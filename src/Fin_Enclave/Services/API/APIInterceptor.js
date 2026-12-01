import AxiosInstance from "./AxiosInstance";

// Intercepts API responses globally.
AxiosInstance.interceptors.response.use(
  (response) => {
    // Returns successful responses without modifying them.
    return response;
  },
  (error) => {
    // Handles common API errors centrally.
    console.error("API Error:", error.response?.data || error.message);

    // Passes the error to the calling service/component.
    return Promise.reject(error);
  }
);