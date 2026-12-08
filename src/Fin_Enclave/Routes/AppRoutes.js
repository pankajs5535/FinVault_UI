import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../Auth/Login/Login";
import ProtectedRoute from "../Auth/ProtectedRoute";
import CountryPage from "../Components/Country/CountryPage";
import CurrencyPage from "../Components/Currency/CurrencyPage";



const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/dashboard"
            element={<h1>FinVault Dashboard</h1>}
          />

          <Route
            path="/dashboard/countries"
            element={<CountryPage />}
          />

          <Route
            path="/dashboard/currencies"
            element={<CurrencyPage />}
          />
        </Route>

        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;