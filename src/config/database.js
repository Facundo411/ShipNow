import mongoose from "mongoose";
import config from "./env.config.js";

export async function connectDB() {
    try {
        await mongoose.connect(config.mongodbUri);
        console.log("Conectado a MongoDB");
    } catch (error) {
        console.error("Error al conectar con MongoDB:", error.message);
        throw error;
    }
}