import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../Auth/Login/Login";
import ProtectedRoute from "../Auth/ProtectedRoute";

// Defines all application routes for FinVault.
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public route: Users can access Login without authentication. */}
        <Route path="/login" element={<Login />} />

        {/* Protected routes: Only authenticated users can access these pages. */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/dashboard"
            element={<h1>FinVault Dashboard</h1>}
          />
        </Route>

        {/* Redirect the root URL to the Login page. */}
        <Route path="/" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;