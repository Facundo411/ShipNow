import UserService from "../services/UserService.js";

const userService = new UserService();

class UserController {
    async getAll(req, res) {
        try {
            const users = await userService.getAllUsers();

            return res.status(200).json({
                status: "success",
                payload: users
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Error al obtener los usuarios"
            });
        }
    }

    async getById(req, res) {
        try {
            const user = await userService.getUserById(req.params.id);

            if (!user) {
                return res.status(404).json({
                    status: "error",
                    message: "Usuario no encontrado"
                });
            }

            return res.status(200).json({
                status: "success",
                payload: user
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Error al obtener el usuario"
            });
        }
    }

    async create(req, res) {
        try {
            const user = await userService.createUser(req.body);

            return res.status(201).json({
                status: "success",
                payload: user
            });
        } catch (error) {
            return res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }
}

export default UserController;