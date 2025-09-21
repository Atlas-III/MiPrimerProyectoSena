import { Navigate } from "react-router-dom";

// HOC para proteger rutas según autenticación y rol
export default function ProtectedRoute({ children, role }) {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

  // Si no hay token → redirigir a login
    if (!token) {
        return <Navigate to="/login" />;
    }

  // Si el rol no coincide → redirigir a login
    if (role && userRole !== role) {
        return <Navigate to="/login" />;
    }

  // Si todo bien → renderiza la página
    return children;
}
