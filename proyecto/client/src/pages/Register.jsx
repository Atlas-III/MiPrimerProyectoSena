import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Register.css";

// Importamos los íconos de FontAwesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        telefono: "",
        password: "",
        confirmPassword: "",
        role: "cliente",
    });

    // Estados para ver/ocultar contraseñas
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const nav = useNavigate();

    const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;

    function validatePassword(password) {
        return passwordRegex.test(password);
    }

    const submit = async (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            Swal.fire({
                icon: "Lo siento",
                title: "Las contraseñas no coinciden",
                text: "Revisa que las contraseñas sean iguales",
            });
            return;
        }

        if (!validatePassword(form.password)) {
            Swal.fire({
                icon: "warning",
                title: "Contraseña insegura",
                text: "La contraseña debe tener mínimo 8 caracteres, una mayúscula, una minúscula y un número.",
            });
            return;
        }

        try {
            const { confirmPassword, ...data } = form;
            await api.post("/auth/register", data);
            Swal.fire({
                title: "Validacion exitosa",
                text: "Sera rediridigido a el inicio de sesíon",
                icon: "success",
                timer: 2000, 
                showConfirmButton: false
            });
        nav("/login");
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Error en registro",
                text: err.response?.data?.msg || err.message,
            });
        }
    };

    return (
        <div className="register-container">
            <div className="register-logo">
                <img src="/Delicias.png" alt="Logo" />
            </div>
            <div className="register-box">
                <h2 className="register-title">Crear cuenta</h2>
                <form className="register-form" onSubmit={submit}>
                    <div className="register-form-1">
                        <input
                            className="register-input"
                            name="name"
                            placeholder="Nombre"
                            value={form.name}
                            onChange={handle}
                            required
                        />
                        <input
                            className="register-input"
                            name="email"
                            placeholder="Email"
                            type="email"
                            value={form.email}
                            onChange={handle}
                            required
                        />
                        <input
                            className="register-input"
                            name="telefono"
                            placeholder="Teléfono"
                            type="tel"
                            value={form.telefono}
                            onChange={handle}
                            required
                        />
                        <select
                            className="register-select"
                            name="role"
                            value={form.role}
                            onChange={handle}
                        >
                            <option value="cliente">Cliente</option>
                            <option value="vendedor">Vendedor</option>
                        </select>
                    </div>

                    <div className="register-form-2">
                        {/* Campo contraseña */}
                        <div className="input-wrapper password-wrapper">
                            <input
                                className="register-input"
                                name="password"
                                placeholder="Contraseña"
                                type={showPassword ? "text" : "password"}
                                value={form.password}
                                onChange={handle}
                                required
                            />
                            <FontAwesomeIcon
                                icon={showPassword ? faEyeSlash : faEye}
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                            />
                            <span className="password-tooltip">
                                La contraseña debe tener al menos 8 caracteres, 
                                una mayúscula, una minúscula y un número.
                            </span>
                        </div>

                        {/* Campo confirmar contraseña */}
                        <div className="input-wrapper">
                            <input
                                className="register-input"
                                name="confirmPassword"
                                placeholder="Confirmar contraseña"
                                type={showConfirmPassword ? "text" : "password"}
                                value={form.confirmPassword}
                                onChange={handle}
                                required
                            />
                            <FontAwesomeIcon
                                icon={showConfirmPassword ? faEyeSlash : faEye}
                                className="toggle-password"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                            />
                        </div>
                    </div>
                    <button type="submit" className="register-button">
                        Registrarse
                    </button>
                </form>
            </div>
        </div>
    );
}
