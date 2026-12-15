import api, { API_ENDPOINTS } from "../config/api";
import { hashPassword, toAppUser } from "../utils/passwordHash";

const USERS_ENDPOINT = API_ENDPOINTS.users;
const normalizeEmail = (email) =>
  String(email || "")
    .trim()
    .toLowerCase();

export const authService = {
  async getUsers() {
    const response = await api.get(USERS_ENDPOINT);
    return (Array.isArray(response.data) ? response.data : []).map(toAppUser);
  },

  async getUserByEmail(email) {
    const normalized = normalizeEmail(email);
    // Compare normalized values locally so email casing cannot create duplicate accounts.
    const users = await this.getUsers();
    return (
      users.find((user) => normalizeEmail(user.email) === normalized) || null
    );
  },

  async registerUser(userData) {
    const email = normalizeEmail(userData.email);
    const existing = await this.getUserByEmail(email);
    if (existing) {
      const error = new Error("This email is already registered.");
      error.code = "EMAIL_EXISTS";
      throw error;
    }
    const payload = {
      name: String(
        userData.displayName ||
          `${userData.firstName || ""} ${userData.lastName || ""}`,
      ).trim(),
      email,
      phone: String(userData.phone || ""),
      role: userData.role || "user",
      passwordHash: userData.passwordHash,
      avatar: userData.avatar || "",
      createdAt: userData.createdAt || new Date().toISOString(),
      // MockAPI supports arbitrary JSON properties; these retain existing account-page data.
      firstName: userData.firstName || "",
      lastName: userData.lastName || "",
      displayName: userData.displayName || "",
      billingAddress: userData.billingAddress || {},
      shippingAddress: userData.shippingAddress || {},
      marketingConsent: Boolean(userData.marketingConsent),
      termsAccepted: Boolean(userData.termsAccepted),
      privacyConsent: Boolean(userData.privacyConsent),
    };
    const response = await api.post(USERS_ENDPOINT, payload);
    return toAppUser(response.data);
  },

  async verifyPassword(user, password) {
    if (!user?.passwordHash) return false;
    return user.passwordHash === (await hashPassword(password));
  },

  async updateUser(id, updatedData) {
    const payload = { ...updatedData };
    if (payload.email) payload.email = normalizeEmail(payload.email);
    if (payload.password) {
      payload.passwordHash = await hashPassword(payload.password);
      delete payload.password;
    }
    if (payload.firstName || payload.lastName || payload.displayName) {
      const first = payload.firstName ?? "";
      const last = payload.lastName ?? "";
      payload.name = payload.displayName || `${first} ${last}`.trim();
    }
    const url = `${USERS_ENDPOINT}/${encodeURIComponent(id)}`;
    const { data: existingUser } = await api.get(url);
    const response = await api.put(url, {
      ...existingUser,
      ...payload,
    });
    return toAppUser(response.data);
  },

  async deleteUser(id) {
    const response = await api.delete(
      `${USERS_ENDPOINT}/${encodeURIComponent(id)}`,
    );
    return response.data;
  },
};
