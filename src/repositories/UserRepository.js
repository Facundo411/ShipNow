import User from "../models/User.js";

class UserRepository {
    async getAll() {
        return await User.find().select("-__v");
    }

    async getById(id) {
        return await User.findById(id).select("-__v");
    }

    async create(userData) {
        return await User.create(userData);
    }
}

export default UserRepository;