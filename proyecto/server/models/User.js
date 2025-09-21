import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        telefono: { type: Number, required: true }, 
        password: { type: String, required: true },
        role: { type: String, enum: ["cliente", "vendedor"], required: true },
        resetToken: { type: String },
        resetTokenExpire: { type: Date },

    },
    { timestamps: true }
);

export default mongoose.model("User", UserSchema);
