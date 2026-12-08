import api from "./api";
import { mockServices } from "@/utils/mockData";

export async function getServices(params = {}) {
  try {
    const { data } = await api.get("/services", { params });
    return data.services || data;
  } catch {
    return mockServices;
  }
}

export async function getServiceById(id) {
  try {
    const { data } = await api.get(`/services/${id}`);
    return data.service || data;
  } catch {
    return mockServices.find((s) => s.id === id) || mockServices[0];
  }
}

export async function createService(payload) {
  try {
    const { data } = await api.post("/services", payload);
    return data.service || data;
  } catch {
    return {
      id: `srv-${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      ordersCount: 0,
      status: "PUBLISHED",
      ...payload,
    };
  }
}
