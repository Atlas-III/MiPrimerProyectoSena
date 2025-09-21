import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2"
import "./Login.css";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post("/auth/login", form);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("name", res.data.name);
            Swal.fire({
                icon: "success",
                title: "¡Bienvenido!",
                text: `Hola ${res.data.name}, has iniciado sesión correctamente.`,
                confirmButtonColor: "#3085d6",
                timer: 2000, 
                showConfirmButton: false
            }).then(() => {
                nav(res.data.role === "cliente" ? "/cliente" : "/vendedor");
                });
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Correo o contraseña incorrectos",
                confirmButtonColor: "#d33",
        });
        }
    };
    return (
        <div className="login-container">
            {/* Logo a la izquierda */}
            <div className="login-logo">
                <img src="/Delicias.png" alt="Logo" />
            </div>

            {/* Formulario a la derecha */}
            <div className="login-form">
                <h2>Iniciar sesión</h2>
                <form onSubmit={submit}>
                    <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="Tu correo"
                        value={form.email}
                        onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                        }
                    />

                    <label>Contraseña</label>
                    <div className="password-wrapper">
                        <input
                            name="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Tu contraseña"
                            value={form.password}
                            onChange={(e) =>
                                setForm({ ...form, password: e.target.value })
                            }
                        />
                        <button
                            type="button"
                            className="show-password-btn"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <FontAwesomeIcon
                                icon={showPassword ? faEyeSlash : faEye}
                            />
                        </button>
                    </div>
                    <button
                        type="button"
                        className="btn-forgot"
                        onClick={() => nav("/forgot-password")}
                    >
                        ¿Olvidaste tu contraseña?
                    </button>
                    <button type="submit" className="btn-login">
                        Iniciar sesión 
                    </button>
                    <button
                        type="button"
                        className="btn-register"
                        onClick={() => nav("/register")}
                    >
                        Crear cuenta
                    </button>
                </form>
            </div>
        </div>
    );
}
