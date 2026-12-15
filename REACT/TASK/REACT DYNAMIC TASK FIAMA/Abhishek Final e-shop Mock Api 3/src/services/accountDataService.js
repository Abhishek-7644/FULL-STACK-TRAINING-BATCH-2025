import api, { API_ENDPOINTS } from "../config/api";

const ENDPOINT = API_ENDPOINTS.accountData;
const asArray = (value) => (Array.isArray(value) ? value : []);
const withoutLegacyFields = (record = {}) => {
  const { wishlist, paymenthistory, ...cleanRecord } = record;
  return cleanRecord;
};

const normalize = (record = {}) => ({
  ...withoutLegacyFields(record),
  cart: asArray(record.cart),
  wishList: asArray(record.wishList ?? record.wishlist),
  orders: asArray(record.orders),
  downloads: asArray(record.downloads),
  addresses: asArray(record.addresses),
  compare: asArray(record.compare),
  paymentHistory: asArray(record.paymentHistory ?? record.paymenthistory),
});

export const accountDataService = {
  async getByUser(user) {
    if (!user?.id) return null;
    const { data } = await api.get(ENDPOINT, {
      params: { userId: String(user.id) },
    });
    const records = Array.isArray(data) ? data : [];
    const record = records.find(
      (item) => String(item.userId ?? "") === String(user.id),
    );
    return record ? normalize(record) : null;
  },

  async ensure(user) {
    if (!user?.id)
      throw new Error("A valid MockAPI user ID is required for account data.");
    const existing = await this.getByUser(user);
    if (existing) {
      // Keep registration addresses in the account-data resource as well.
      if (!existing.addresses.length) {
        const initialAddresses = [
          user.billingAddress && Object.keys(user.billingAddress).length
            ? { ...user.billingAddress, type: "billing" }
            : null,
          user.shippingAddress && Object.keys(user.shippingAddress).length
            ? { ...user.shippingAddress, type: "shipping" }
            : null,
        ].filter(Boolean);
        if (initialAddresses.length) {
          const url = `${ENDPOINT}/${encodeURIComponent(existing.id)}`;
          const { data: currentRecord } = await api.get(url);
          const { data } = await api.put(url, {
            ...withoutLegacyFields(currentRecord),
            addresses: initialAddresses,
            updatedAt: new Date().toISOString(),
          });
          return normalize(data);
        }
      }
      return existing;
    }
    const now = new Date().toISOString();
    const addresses = [
      user.billingAddress && Object.keys(user.billingAddress).length
        ? { ...user.billingAddress, type: "billing" }
        : null,
      user.shippingAddress && Object.keys(user.shippingAddress).length
        ? { ...user.shippingAddress, type: "shipping" }
        : null,
    ].filter(Boolean);
    const { data } = await api.post(ENDPOINT, {
      userId: String(user.id),
      cart: [],
      wishList: [],
      orders: [],
      downloads: [],
      addresses,
      compare: [],
      paymentHistory: [],
      createdAt: now,
      updatedAt: now,
    });
    return normalize(data);
  },

  async update(user, patch) {
    const record = await this.ensure(user);
    const safePatch = { ...patch, updatedAt: new Date().toISOString() };
    // Always write the exact field names configured in MockAPI.
    if ("wishlist" in safePatch) {
      safePatch.wishList = safePatch.wishlist;
      delete safePatch.wishlist;
    }
    if ("paymenthistory" in safePatch) {
      safePatch.paymentHistory = safePatch.paymenthistory;
      delete safePatch.paymenthistory;
    }
    const url = `${ENDPOINT}/${encodeURIComponent(record.id)}`;
    const { data: currentRecord } = await api.get(url);
    const { data } = await api.put(url, {
      ...withoutLegacyFields(currentRecord),
      ...safePatch,
    });
    return normalize(data);
  },

  async save(user, values) {
    return this.update(user, {
      cart: asArray(values.cart),
      wishList: asArray(values.wishlist ?? values.wishList),
      compare: asArray(values.compare),
    });
  },

  async saveAddress(user, type, address) {
    if (!["billing", "shipping"].includes(type)) {
      throw new Error("Invalid address type.");
    }
    if (!address || typeof address !== "object") {
      throw new Error("A valid address is required.");
    }
    const record = await this.ensure(user);
    const addresses = record.addresses.filter(
      (item) => item.type !== type,
    );
    addresses.push({
      ...address,
      type,
    });
    return this.update(user, { addresses });
  },  async delete(user) {
    const record = await this.getByUser(user);
    if (!record?.id) return false;
    await api.delete(`${ENDPOINT}/${encodeURIComponent(record.id)}`);
    return true;
  },
};

