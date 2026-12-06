import AxiosInstance from "../Services/API/AxiosInstance";

let refreshPromise = null;

const AuthService = {
  login: (credentials) =>
    AxiosInstance.post("/api/Auth/login", credentials),

  refreshToken: () => {
    if (!refreshPromise) {
      refreshPromise = AxiosInstance.post("/api/Auth/refresh")
        .finally(() => {
          refreshPromise = null;
        });
    }

    return refreshPromise;
  },

  logout: () =>
    AxiosInstance.post("/api/Auth/logout"),

  changePassword: (passwordData) =>
    AxiosInstance.post("/api/Auth/change-password", passwordData),
};

export default AuthService;