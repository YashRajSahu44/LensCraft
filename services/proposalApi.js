import api from "./api";
import { mockProposals } from "@/utils/mockData";

export async function getProposals() {
  try {
    const { data } = await api.get("/proposals");
    return data.proposals || data;
  } catch {
    return mockProposals;
  }
}

export async function getProposalById(id) {
  try {
    const { data } = await api.get(`/proposals/${id}`);
    return data.proposal || data;
  } catch {
    return mockProposals.find((p) => p.id === id) || mockProposals[0];
  }
}

export async function submitProposal(payload) {
  try {
    const { data } = await api.post("/proposals", payload);
    return data.proposal || data;
  } catch {
    return {
      id: `PROP-${Math.floor(300 + Math.random() * 600)}`,
      status: "PENDING",
      direction: "SENT",
      ...payload,
    };
  }
}

export async function updateProposalStatus(id, status) {
  try {
    const { data } = await api.patch(`/proposals/${id}`, { status });
    return data;
  } catch {
    return { id, status };
  }
}
