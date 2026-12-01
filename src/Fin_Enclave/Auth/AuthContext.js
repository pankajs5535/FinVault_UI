import { createContext, useContext, useState } from "react";

// Creates a shared authentication context.
const AuthContext = createContext(null);

// Provides authentication information to child components.
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);

  // Stores user information and access token after login.
  const login = (authData) => {
    setUser({
      userId: authData.userId,
      username: authData.username,
      role: authData.role,
    });

    setAccessToken(authData.accessToken);
  };

  // Clears authentication information during logout.
  const logout = () => {
    setUser(null);
    setAccessToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: !!accessToken,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for accessing authentication information.
export const useAuth = () => {
  return useContext(AuthContext);
};