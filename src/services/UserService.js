import UserRepository from "../repositories/UserRepository.js";
import { USER_ROLES } from "../constants/index.js";

class UserService {
    constructor() {
        this.repository = new UserRepository();
    }

    async getAllUsers() {
        return await this.repository.getAll();
    }

    async getUserById(id) {
        return await this.repository.getById(id);
    }

    async createUser(userData) {
        if (!userData.name || !userData.email) {
            throw new Error("El nombre y el email son obligatorios");
        }

        const user = {
            name: userData.name,
            email: userData.email,
            role: userData.role || USER_ROLES.USER
        };

        return await this.repository.create(user);
    }
}

export default UserService;