import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../Auth/Login/Login";
import ProtectedRoute from "../Auth/ProtectedRoute";
import CountryPage from "../Components/Country/CountryPage";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/dashboard"
            element={<h1>FinVault Dashboard</h1>}
          />

          <Route
            path="/countries"
            element={<CountryPage />}
          />
        </Route>

        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;