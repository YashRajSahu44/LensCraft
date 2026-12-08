import api from "./api";

const buildMockUser = ({ name, email, role }) => {
  const cleanEmail = (email || "maya@lenscraft.studio").trim();
  const fallbackName =
    cleanEmail.split("@")[0]?.charAt(0).toUpperCase() +
    (cleanEmail.split("@")[0]?.slice(1) || "");
  const finalName = name?.trim() || fallbackName || "Maya Lin";
  const initials = finalName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const normalizedRole =
    role === "creator" || role === "FREELANCER" ? "FREELANCER" : "CLIENT";

  return {
    id: "usr-local-1",
    name: finalName,
    email: cleanEmail,
    avatarInitials: initials || "ML",
    role: normalizedRole,
    activeMode: normalizedRole,
    roles: ["CLIENT", "FREELANCER"],
  };
};

export async function loginUser({ email, password, role }) {
  try {
    const { data } = await api.post("/auth/login", { email, password });
    return {
      user: data.user,
      token: data.token,
    };
  } catch (error) {
    // Fallback to mock authentication when backend API is unavailable in dev
    if (!error?.response) {
      return {
        user: buildMockUser({ email, role }),
        token: "mock-lenscraft-jwt-token",
        isMock: true,
      };
    }
    throw error;
  }
}

export async function registerUser({ name, email, password, role }) {
  try {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password,
      role,
    });
    return {
      user: data.user,
      token: data.token,
    };
  } catch (error) {
    if (!error?.response) {
      return {
        user: buildMockUser({ name, email, role }),
        token: "mock-lenscraft-jwt-token",
        isMock: true,
      };
    }
    throw error;
  }
}

export async function fetchCurrentUser() {
  const { data } = await api.get("/auth/me");
  return data.user;
}
