import axios from "axios";
import API_BASE_URL from "./APIConfig";

// Creates a reusable Axios instance with our backend URL.
const AxiosInstance = axios.create({
  baseURL: API_BASE_URL,

  // Sets the default content type for JSON requests.
  headers: {
    "Content-Type": "application/json",
  },
});

// Export this instance so all API services can reuse it.
export default AxiosInstance;