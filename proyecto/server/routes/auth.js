import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import dotenv from "dotenv"
import nodemailer from "nodemailer";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();
dotenv.config();

// Registro
router.post("/register", async (req, res) => {
    try {
        const { name, email, telefono, password, role } = req.body;

        // Validación de campos
        if (!name || !email || !telefono || !password || !role) {
            return res.status(400).json({ msg: "Datos incompletos" });
        }

        // Validar si ya existe el email
        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ msg: "Email ya registrado" });

        // Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        // Crear usuario
        const user = new User({ name, email, telefono, password: hash, role });
        await user.save();

        res.status(201).json({ msg: "Usuario registrado correctamente" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "Usuario no encontrado" });

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(400).json({ msg: "Contraseña incorrecta" });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "8h" }
        );

        res.json({ token, role: user.role, name: user.name });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Ruta protegida
router.get("/me", verifyToken, async (req, res) => {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
});

// Cambio de contraseña
// Forgot Password
router.post("/forgot-password", async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "Usuario no encontrado" });

        // Generar token
        const token = crypto.randomBytes(32).toString("hex");
        user.resetToken = token;
        user.resetTokenExpire = Date.now() + 3600000; // 1 hora
        await user.save();

        // Configuración del correo
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const resetLink = `http://localhost:5173/reset-password/${token}`;

        await transporter.sendMail({
            to: user.email,
            subject: "Recuperar contraseña",
            text: `Haz clic en este enlace para cambiar tu contraseña: ${resetLink}`,
        });

        res.json({ msg: "Correo enviado" });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// Resetear contraseña
router.post("/reset-password/:token", async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        const user = await User.findOne({
            resetToken: token,
            resetTokenExpire: { $gt: Date.now() }, // que no esté expirado
        });

        if (!user) {
            return res.status(400).json({ msg: "Token inválido o expirado" });
        }

        // Encriptar nueva contraseña
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        // Limpiar token para que no se reutilice
        user.resetToken = undefined;
        user.resetTokenExpire = undefined;

        await user.save();

        res.json({ msg: "Contraseña cambiada correctamente" });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

// Obtener todos los usuarios (solo para pruebas)
router.get("/users", async (req, res) => {
    try {
        const users = await User.find().select("-password"); 
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


export default router;
