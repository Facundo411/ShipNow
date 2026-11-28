import app from "./app.js";
import config from "./config/env.config.js";
import { connectDB } from "./config/database.js";

const PORT = config.port;

async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
}

startServer();