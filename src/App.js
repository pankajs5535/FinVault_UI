import './App.css';
import "./Fin_Enclave/Services/API/APIInterceptor";
import { AuthProvider } from "./Fin_Enclave/Auth/AuthContext";
import AppRoutes from "./Fin_Enclave/Routes/AppRoutes";

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;