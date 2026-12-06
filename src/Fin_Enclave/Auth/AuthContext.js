import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import AuthService from "./AuthService";
import { setAccessToken } from "../Services/API/APIInterceptor";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authData, setAuthData] = useState(null);
  const [accessToken, setToken] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const login = (data) => {
    setAuthData(data);
    setToken(data.accessToken);
    setAccessToken(data.accessToken);
  };

  const logout = async () => {
    try {
      await AuthService.logout();
    } finally {
      setAuthData(null);
      setToken(null);
      setAccessToken(null);
    }
  };

  useEffect(() => {
    const restoreAuthentication = async () => {
      try {
        const response = await AuthService.refreshToken();
        const data = response.data.data;

        setAuthData(data);
        setToken(data.accessToken);
        setAccessToken(data.accessToken);
      } catch (error) {
        setAuthData(null);
        setToken(null);
        setAccessToken(null);
      } finally {
        setIsInitializing(false);
      }
    };

    restoreAuthentication();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        authData,
        user: authData?.user ?? authData,
        accessToken,
        isInitializing,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};