"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { loginUser, registerUser } from "@/services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("lenscraft_user");
      const storedToken = localStorage.getItem("lenscraft_token");

      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        const normalizedMode =
          parsed.activeMode ||
          (parsed.role === "creator" || parsed.role === "FREELANCER"
            ? "FREELANCER"
            : "CLIENT");
        const initials = (parsed.name || "ML")
          .split(" ")
          .map((part) => part[0])
          .join("")
          .toUpperCase()
          .slice(0, 2);

        setUser({
          ...parsed,
          avatarInitials: parsed.avatarInitials || initials,
          activeMode: normalizedMode,
          roles: parsed.roles || ["CLIENT", "FREELANCER"],
        });
        setToken(storedToken || "mock-lenscraft-jwt-token");
      }
    } catch {
      localStorage.removeItem("lenscraft_user");
      localStorage.removeItem("lenscraft_token");
    } finally {
      setLoading(false);
    }
  }, []);

  const persistSession = useCallback((nextUser, nextToken) => {
    localStorage.setItem("lenscraft_user", JSON.stringify(nextUser));
    localStorage.setItem("lenscraft_token", nextToken);
    setUser(nextUser);
    setToken(nextToken);
  }, []);

  const login = useCallback(
    async ({ email, password, role }) => {
      const result = await loginUser({ email, password, role });
      persistSession(result.user, result.token);
      router.push("/dashboard");
      return result;
    },
    [persistSession, router]
  );

  const register = useCallback(
    async ({ name, email, password, role }) => {
      const result = await registerUser({ name, email, password, role });
      persistSession(result.user, result.token);
      router.push("/dashboard");
      return result;
    },
    [persistSession, router]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("lenscraft_user");
    localStorage.removeItem("lenscraft_token");
    setUser(null);
    setToken(null);
    router.push("/login");
  }, [router]);

  const switchMode = useCallback((mode) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, activeMode: mode };
      localStorage.setItem("lenscraft_user", JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        logout,
        switchMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
