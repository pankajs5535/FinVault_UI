import AxiosInstance from "./AxiosInstance";

// Tests the connection to the FinVault backend.
const testAPIConnection = async () => {
  try {
    const response = await AxiosInstance.get("/api/Country");

    console.log("API Connection Successful:", response.data);
  } catch (error) {
    console.error("API Connection Failed:", error.message);
  }
};

export default testAPIConnection;