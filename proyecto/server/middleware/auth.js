import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ msg: "No token" });
    const token = authHeader.split(" ")[1];
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        next();
    } catch (err) {
        return res.status(401).json({ msg: "Token inválido" });
    }
};

// Middleware para requerir rol concreto (ejemplo)
// export const requireRole = (role) => (req, res, next) => {
//   if (req.user.role !== role) return res.status(403).json({ msg: "Acceso denegado" });
//   next();
// };
