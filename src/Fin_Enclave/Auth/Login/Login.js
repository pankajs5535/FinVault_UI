import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../AuthService";
import { useAuth } from "../AuthContext";

// This component provides the login screen for FinVault.
// It authenticates users through the backend and stores their login information.
const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [credentials, setCredentials] = useState({
    identifier: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Updates the login form whenever the user types.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setCredentials((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Sends login credentials to the FinVault backend.
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await AuthService.login(credentials);

      // Stores the authenticated user's information in AuthContext.
      // Extract authentication data from the backend response wrapper.
      const authData = response.data.data;

      // Store user information and access token in AuthContext.
      login(authData);

      // Redirects the user to the dashboard after successful login.
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <h2 className="text-center mb-4">FinVault Login</h2>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username or Email</label>

              <input
                type="text"
                name="identifier"
                className="form-control"
                value={credentials.identifier}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>

              <input
                type="password"
                name="password"
                className="form-control"
                value={credentials.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;