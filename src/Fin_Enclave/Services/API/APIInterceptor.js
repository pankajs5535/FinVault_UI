import AxiosInstance from "./AxiosInstance";
import AuthService from "../../Auth/AuthService";

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

AxiosInstance.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

AxiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.error(
      "API Error:",
      error.response?.data || error.message
    );

    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/api/Auth/login") &&
      !originalRequest.url?.includes("/api/Auth/refresh") &&
      !originalRequest.url?.includes("/api/Auth/logout")
    ) {
      originalRequest._retry = true;

      try {
        const response = await AuthService.refreshToken();
        const newAccessToken = response.data.data.accessToken;

        setAccessToken(newAccessToken);

        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        return AxiosInstance(originalRequest);
      } catch (refreshError) {
        setAccessToken(null);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);