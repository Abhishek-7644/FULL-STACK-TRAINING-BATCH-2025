import api, { API_ENDPOINTS } from "../config/api";

const ACCOUNT_ENDPOINT = API_ENDPOINTS.accountData;
const withoutLegacyFields = (record = {}) => {
  const { wishlist, paymenthistory, ...cleanRecord } = record;
  return cleanRecord;
};

const asArray = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
};

const normalizeOrder = (order, accountRecord) => ({
  ...order,
  userId: order.userId ?? accountRecord.userId,
  accountDataId: accountRecord.id,
  customer: order.customer || {
    email: order.email || accountRecord.email || "",
  },
});

const readAccountRecords = async () => {
  const response = await api.get(ACCOUNT_ENDPOINT);
  return Array.isArray(response.data) ? response.data : [];
};

const findAccountRecord = (records, userId, email) => {
  const normalizedUserId = String(userId ?? "").trim();
  const normalizedEmail = String(email ?? "")
    .trim()
    .toLowerCase();

  // When a real MockAPI user ID is available, never attach the order to
  // another account merely because an email happens to match.
  if (normalizedUserId) {
    return records.find(
      (record) => String(record.userId ?? "").trim() === normalizedUserId,
    );
  }

  return records.find((record) => {
    const recordOrders = asArray(record.orders);
    return Boolean(
      normalizedEmail &&
      (String(record.email ?? "")
        .trim()
        .toLowerCase() === normalizedEmail ||
        recordOrders.some((order) => {
          const orderEmail = String(order.customer?.email || order.email || "")
            .trim()
            .toLowerCase();
          return orderEmail === normalizedEmail;
        })),
    );
  });
};

const flattenOrders = (records) =>
  records.flatMap((record) =>
    asArray(record.orders).map((order) => normalizeOrder(order, record)),
  );

const findOrderAccountRecord = (records, orderId, owner = null) => {
  return records.find((record) => {
    const order = asArray(record.orders).find(
      (item) => String(item.id) === String(orderId),
    );
    if (!order) return false;
    // No owner means this is the existing admin operation.
    if (!owner) return true;
    const ownerId = String(owner.userId ?? "").trim();
    const ownerEmail = String(owner.email ?? "").trim().toLowerCase();
    const recordUserId = String(record.userId ?? "").trim();
    if (ownerId && recordUserId) {
      if (ownerId !== recordUserId) return false;
      const orderUserId = String(order.userId ?? "").trim();
      return !orderUserId || orderUserId === ownerId;
    }
    const orderEmail = String(
      order.customer?.email || order.email || record.email || "",
    ).trim().toLowerCase();
    return Boolean(ownerEmail && orderEmail === ownerEmail);
  });
};export const orderService = {
  // The project has a single account-data resource, so orders are stored
  // inside each customer's myaccountdata record rather than /orders.
  getOrders: async () => {
    const records = await readAccountRecords();
    return flattenOrders(records);
  },

  getOrdersByUserId: async (userId) => {
    const records = await readAccountRecords();
    const record = records.find(
      (item) => String(item.userId) === String(userId),
    );
    return record
      ? asArray(record.orders).map((order) => normalizeOrder(order, record))
      : [];
  },

  getOrdersByEmail: async (email) => {
    const normalizedEmail = String(email || "")
      .trim()
      .toLowerCase();
    if (!normalizedEmail) return [];
    const records = await readAccountRecords();
    return flattenOrders(records).filter((order) => {
      const ownerEmail = String(order.customer?.email || order.email || "")
        .trim()
        .toLowerCase();
      return ownerEmail === normalizedEmail;
    });
  },

  createOrder: async (orderData) => {
    const records = await readAccountRecords();
    const email = String(orderData.customer?.email || orderData.email || "")
      .trim()
      .toLowerCase();
    const userId = orderData.userId ?? orderData.customer?.userId ?? "";

    if (!userId && !email) {
      throw new Error(
        "A signed-in user ID or customer email is required to save an order.",
      );
    }

    const now = new Date().toISOString();
    const newOrder = {
      ...orderData,
      id: `ORD-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
      userId: String(userId || email),
      createdAt: now,
      status: "Processing",
    };

    const accountRecord = findAccountRecord(records, userId, email);

    if (accountRecord?.id !== undefined && accountRecord?.id !== null) {
      const currentOrders = asArray(accountRecord.orders);
      const currentPayments = asArray(
        accountRecord.paymentHistory ?? accountRecord.paymenthistory,
      );
      const currentDownloads = asArray(accountRecord.downloads);
      const updatedRecord = await api.put(
        `${ACCOUNT_ENDPOINT}/${encodeURIComponent(accountRecord.id)}`,
        {
          ...withoutLegacyFields(accountRecord),
          orders: [...currentOrders, newOrder],
          paymentHistory: [
            ...currentPayments,
            {
              orderId: newOrder.id,
              amount: Number(newOrder.total ?? newOrder.totalAmount ?? 0),
              method: newOrder.paymentMethod || "",
              status: "Pending",
              createdAt: now,
            },
          ],
          downloads: [
            ...currentDownloads,
            { orderId: newOrder.id, type: "receipt", createdAt: now },
          ],
          updatedAt: now,
        },
      );
      return normalizeOrder(newOrder, updatedRecord.data);
    }

    const createdRecord = await api.post(ACCOUNT_ENDPOINT, {
      userId: String(userId || email),
      email,
      cart: [],
      wishList: [],
      orders: [newOrder],
      downloads: [{ orderId: newOrder.id, type: "receipt", createdAt: now }],
      addresses: [],
      compare: [],
      paymentHistory: [
        {
          orderId: newOrder.id,
          amount: Number(newOrder.total ?? newOrder.totalAmount ?? 0),
          method: newOrder.paymentMethod || "",
          status: "Pending",
          createdAt: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
    });

    return normalizeOrder(newOrder, createdRecord.data);
  },

  updateOrder: async (orderId, updatedData, owner = null) => {
    const records = await readAccountRecords();
    const accountRecord = findOrderAccountRecord(records, orderId, owner);
    if (!accountRecord) {
      throw new Error(
        `Order ${orderId} was not found for the requested account.`,
      );
    }
    const existingOrder = asArray(accountRecord.orders).find(
      (order) => String(order.id) === String(orderId),
    );
    // Customer cancellation is limited to their own Processing order.
    if (owner) {
      if (updatedData.status !== "Cancelled") {
        throw new Error("Customers can only cancel their own orders.");
      }
      if (existingOrder.status !== "Processing") {
        throw new Error("Only Processing orders can be cancelled.");
      }
    }
    const now = new Date().toISOString();
    const updatedOrders = asArray(accountRecord.orders).map((order) =>
      String(order.id) === String(orderId)
        ? {
            ...order,
            ...(owner ? { status: "Cancelled" } : updatedData),
            updatedAt: now,
          }
        : order,
    );
    const updatedPayments = asArray(
      accountRecord.paymentHistory ?? accountRecord.paymenthistory,
    ).map((payment) =>
      String(payment.orderId) === String(orderId) && updatedData.status
        ? { ...payment, status: updatedData.status, updatedAt: now }
        : payment,
    );
    const updatedRecord = await api.put(
      `${ACCOUNT_ENDPOINT}/${encodeURIComponent(accountRecord.id)}`,
      {
        ...withoutLegacyFields(accountRecord),
        orders: updatedOrders,
        paymentHistory: updatedPayments,
        updatedAt: now,
      },
    );
    const savedOrder = asArray(updatedRecord.data.orders).find(
      (order) => String(order.id) === String(orderId),
    );
    return savedOrder ? normalizeOrder(savedOrder, updatedRecord.data) : null;
  },

  deleteOrder: async (orderId, owner = null) => {
    const records = await readAccountRecords();
    const accountRecord = findOrderAccountRecord(records, orderId, owner);
    if (!accountRecord) {
      throw new Error(
        `Order ${orderId} was not found for the requested account.`,
      );
    }
    const existingOrder = asArray(accountRecord.orders).find(
      (order) => String(order.id) === String(orderId),
    );
    if (owner && existingOrder.status !== "Cancelled") {
      throw new Error("Only your cancelled orders can be deleted.");
    }
    const now = new Date().toISOString();
    const updatedRecord = await api.put(
      `${ACCOUNT_ENDPOINT}/${encodeURIComponent(accountRecord.id)}`,
      {
        ...withoutLegacyFields(accountRecord),
        orders: asArray(accountRecord.orders).filter(
          (order) => String(order.id) !== String(orderId),
        ),
        paymentHistory: asArray(
          accountRecord.paymentHistory ?? accountRecord.paymenthistory,
        ).filter((payment) => String(payment.orderId) !== String(orderId)),
        downloads: asArray(accountRecord.downloads).filter(
          (download) => String(download.orderId) !== String(orderId),
        ),
        updatedAt: now,
      },
    );
    return updatedRecord.data;
  },
};

