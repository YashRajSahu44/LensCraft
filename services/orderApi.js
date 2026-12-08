import api from "./api";
import { mockOrders, ORDER_STATUSES } from "@/utils/mockData";

export async function getOrders() {
  try {
    const { data } = await api.get("/orders");
    return data.orders || data;
  } catch {
    return mockOrders;
  }
}

export async function getOrderById(id) {
  try {
    const { data } = await api.get(`/orders/${id}`);
    return data.order || data;
  } catch {
    return mockOrders.find((o) => o.id === id) || mockOrders[0];
  }
}

export async function initiatePayment(payload) {
  try {
    const { data } = await api.post("/payments/initiate", payload);
    return data;
  } catch {
    const isFailure = Boolean(payload?.simulateFailure);
    return {
      success: !isFailure,
      orderId: payload?.orderId || `ORD-${Math.floor(1050 + Math.random() * 900)}`,
      status: isFailure
        ? ORDER_STATUSES.PAYMENT_FAILED
        : ORDER_STATUSES.ACTIVE,
      transactionId: `PAY-${Date.now()}`,
    };
  }
}

export async function completeOrderSettlement(orderId, reviewPayload) {
  try {
    const { data } = await api.post(`/orders/${orderId}/approve`, reviewPayload);
    return data;
  } catch {
    return {
      orderId,
      status: ORDER_STATUSES.COMPLETED,
      settlementTriggered: true,
    };
  }
}
