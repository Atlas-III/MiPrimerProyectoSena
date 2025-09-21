import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { FaEye, FaEyeSlash } from "react-icons/fa"; 
import "./Register.css"; 

export default function ResetPassword() {
    const { token } = useParams(); 
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            Swal.fire({
                icon: "Lo siento",
                title: "Las contraseñas no coinciden",
                text: "Revisa que las contraseñas sean iguales",
            });
            return;
        }

        try {
            await api.post(`/auth/reset-password/${token}`, { password });
            alert("Contraseña restablecida correctamente.");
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
                <h2 className="register-title">Restablecer contraseña</h2>
                <form className="register-form" onSubmit={submit}>
                    
                    {/* Nueva contraseña */}
                    <div className="password-wrapper">
                        <input
                            className="register-input"
                            type={showPassword ? "text" : "password"}
                            placeholder="Nueva contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <span
                            className="toggle-password"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>
                        <span className="password-tooltip">
                            La contraseña debe tener al menos 8 caracteres,
                            una mayúscula, una minúscula y un número.
                        </span>
                    </div>

                    {/* Confirmar contraseña */}
                    <div className="password-wrapper">
                        <input
                            className="register-input"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirmar nueva contraseña"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <span
                            className="toggle-password-reset"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>

                    <button type="submit" className="register-button">
                        Cambiar contraseña
                    </button>
                </form>
            </div>
        </div>
    );
}
