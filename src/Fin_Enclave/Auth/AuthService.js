import AxiosInstance from "../Services/API/AxiosInstance";

const AuthService = {
  // Authenticates the user and obtains access and refresh tokens.
  login: (credentials) =>
    AxiosInstance.post("/api/Auth/login", credentials),

  // Requests a new access token using the refresh token.
  refreshToken: (refreshToken) =>
    AxiosInstance.post("/api/Auth/refresh", { refreshToken }),

  // Logs out the authenticated user.
  logout: (refreshToken) => AxiosInstance.post("/api/Auth/logout", { refreshToken }
    ),

  // Changes the current user's password.
  changePassword: (passwordData) =>
    AxiosInstance.post("/api/Auth/change-password", passwordData),
};

export default AuthService;