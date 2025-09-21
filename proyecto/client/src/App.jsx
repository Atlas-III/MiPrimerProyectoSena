import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import DashboardCliente from "./pages/DashboardCliente";
import DashboardVendedor from "./pages/DashboardVendedor";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Página inicial redirige a login */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Rutas públicas */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      {/* Área Cliente */}
      <Route
        path="/cliente"
        element={
          <ProtectedRoute role="cliente">
            <DashboardCliente />
          </ProtectedRoute>
        }
      />

      {/* Área Vendedor */}
      <Route
        path="/vendedor"
        element={
          <ProtectedRoute role="vendedor">
            <DashboardVendedor />
          </ProtectedRoute>
        }
      />

      {/* Ruta comodín para manejar 404 */}
      <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
    </Routes>
  );
}

export default App;
