import React from "react";

export default function ClientePage() {
    const name = localStorage.getItem("name");
    return (
    <div>
        <h2>Área Cliente</h2>
        <p>Bienvenido {name || "(cliente)"}</p>
        <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }}>Cerrar sesión</button>
    </div>
    );
}