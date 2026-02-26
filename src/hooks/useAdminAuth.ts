import { useState, useEffect } from "react";

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/admin/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("UNAUTHORIZED");
      }

      setIsAuthenticated(true);
    } catch (error) {
      localStorage.removeItem("adminToken");
      setIsAuthenticated(false);
    }
    setLoading(false);
  };

  const login = (token: string) => {
    localStorage.setItem("adminToken", token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    setIsAuthenticated(false);
  };

  // Oturum süresi kontrolü (her 5 dakikada bir)
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      checkAuth();
    }, 5 * 60 * 1000); // 5 dakika

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  return {
    isAuthenticated,
    loading,
    login,
    logout,
    checkAuth
  };
}