import React, {
  createContext,
  useState,
  useCallback,
  useMemo,
  useContext,
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { jwtDecode } from "jwt-decode";
import { loginUser } from "../api/auth";

export const JWT_TOKEN_KEY = "jwtToken";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem(JWT_TOKEN_KEY);
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 < Date.now()) {
          console.warn("Token has expired.");
          localStorage.removeItem(JWT_TOKEN_KEY);
        } else {
          setUser({
            id: parseInt(decoded.sub, 10),
            email: decoded.email || "",
            name: decoded.name || "Unknown User",
            role: decoded.role || "",
          });
        }
      } catch (error) {
        console.error("Invalid token:", error);
        localStorage.removeItem(JWT_TOKEN_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    try {
      const response = await loginUser(email, password);
      if (!response || !response.token) {
        throw new Error("Invalid response from server");
      }
      const { token } = response;
      localStorage.setItem(JWT_TOKEN_KEY, token);
      const decoded = jwtDecode(token);
      if (!decoded || !decoded.sub) {
        throw new Error("Invalid token structure");
      }
      const user = {
        id: parseInt(decoded.sub, 10),
        email: decoded.email || "",
        name: decoded.name || "Unknown User",
        role: decoded.role || "",
      };
      setUser(user);
      toast.success("Inloggen succesvol!");
      return true;
    } catch (error) {
      console.error("Inloggen mislukt:", error);
      if (error.response && error.response.status === 401) {
        toast.error("Ongeldige e-mail of wachtwoord.");
      } else if (error.response && error.response.status >= 500) {
        toast.error("Serverfout. Probeer het later opnieuw.");
      } else {
        toast.error(
          "Er is een netwerkfout opgetreden. Controleer uw verbinding en probeer het opnieuw."
        );
      }
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(JWT_TOKEN_KEY);
    setUser(null);
    navigate("/login");
    toast.info("U bent uitgelogd.");
  }, [navigate]);

  const value = useMemo(
    () => ({
      isAuthed: !!user,
      user,
      login,
      logout,
      isLoading,
    }),
    [user, login, logout, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
