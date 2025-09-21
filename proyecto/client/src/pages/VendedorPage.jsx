import React from "react";

export default function VendedorPage() {
    const name = localStorage.getItem("name");
    return (
        <div>
            <h2>Área Vendedor</h2>
            <p>Bienvenido {name || "(vendedor)"}</p>
            <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }}>Cerrar sesión</button>
        </div>
    );
}