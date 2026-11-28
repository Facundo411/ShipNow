import dotenv from "dotenv";

dotenv.config();

const requiredEnvVariables = [
    "PORT",
    "MONGODB_URI",
    "NODE_ENV"
];

for (const variable of requiredEnvVariables) {
    if (!process.env[variable]) {
        throw new Error(`Falta la variable de entorno: ${variable}`);
    }
}

const config = {
    port: process.env.PORT,
    mongodbUri: process.env.MONGODB_URI,
    nodeEnv: process.env.NODE_ENV
};

export default config;