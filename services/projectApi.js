import api from "./api";
import { mockProjects } from "@/utils/mockData";

export async function getProjects(params = {}) {
  try {
    const { data } = await api.get("/projects", { params });
    return data.projects || data;
  } catch {
    return mockProjects;
  }
}

export async function getProjectById(id) {
  try {
    const { data } = await api.get(`/projects/${id}`);
    return data.project || data;
  } catch {
    return mockProjects.find((p) => p.id === id) || mockProjects[0];
  }
}

export async function createProject(payload) {
  try {
    const { data } = await api.post("/projects", payload);
    return data.project || data;
  } catch {
    return {
      id: `prj-${Date.now()}`,
      proposalsCount: 0,
      status: "OPEN",
      ...payload,
    };
  }
}
