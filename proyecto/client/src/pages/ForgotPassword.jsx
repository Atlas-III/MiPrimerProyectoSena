import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Register.css"; // reutilizamos estilos de Register/Login

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/auth/forgot-password", { email });
            alert("Revisa tu correo para restablecer la contraseña.");
            nav("/login");
        } catch (err) {
            alert(err.response?.data?.msg || err.message);
        }
    };

    return (
        <div className="register-container">
            <div className="register-logo">
                <img src="/Delicias.png" alt="Logo" />
            </div>
            <div className="register-box">
                <h2 className="register-title">¿Olvidaste tu contraseña?</h2>
                <form className="register-form" onSubmit={submit}>
                    <input
                        className="register-input"
                        type="email"
                        placeholder="Ingresa tu correo"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit" className="register-button">
                        Enviar enlace de recuperación
                    </button>
                </form>
            </div>
        </div>
    );
}
