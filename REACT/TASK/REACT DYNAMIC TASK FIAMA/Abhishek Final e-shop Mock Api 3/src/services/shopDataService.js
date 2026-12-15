// Shopping data is stored in the existing `myaccountdata` resource by accountDataService.
// This helper only provides the lightweight client-side demo session token; it is not server authentication.
export const shopDataService = {
  async loadAll() {
    return { cart: [], wishlist: [], compare: [] };
  },
  async save() {
    return null;
  },
};

export const sessionService = {
  async create(user) {
    const token =
      globalThis.crypto?.randomUUID?.() ||
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    return { token, sessionId: null, userId: String(user.id) };
  },
  async validate(user) {
    // Local demo session only; MockAPI users-only plan cannot revoke server sessions.
    return Boolean(user?.id && user?.sessionToken);
  },
  async revokeAll() {
    return false;
  },
};
