import './App.css';
import "./Fin_Enclave/Services/API/APIInterceptor";
import { AuthProvider } from "./Fin_Enclave/Auth/AuthContext";

function App() {
  return (
    <AuthProvider>
      <div className="App">

        {/* Main application content will be added here. */}

      </div>
    </AuthProvider>
  );
}

export default App;