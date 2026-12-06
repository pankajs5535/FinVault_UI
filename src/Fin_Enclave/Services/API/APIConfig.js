// process.env is used to access environment variables.
// REACT_APP_API_BASE_URL is a custom variable defined in the .env file.
//
// If REACT_APP_API_BASE_URL is available, use its value.
// Otherwise, use "https://localhost:7156" as the default URL.
//
// || means OR (fallback operator).

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "https://localhost:7156";

// export default allows us to import API_BASE_URL
// and use it in other files of our project.

export default API_BASE_URL;