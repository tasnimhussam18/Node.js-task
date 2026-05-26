const userService = require("../services/usersService");

const signUp = async (req, res, next) => {
    try {
        const { name, email, password, age } = req.body;
        const user = await userService.signUp({ name, email, password, age });
        res.status(201).json({
            message: "User Created Successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

const signIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await userService.validateCredentails({ email, password });
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        const token = await userService.generateJWT(user);
        res.status(200).json({
            message: "User Signed In Successfully",
            data: { token }
        });
    } catch (error) {
        next(error);
    }
};

const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userService.getUserById(id);
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }
        res.status(200).json({
            message: "User Fetched Successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

const getAllUsers = async (req, res, next) => {
    try {
        const data = await userService.getAllUsers(req.query);
        res.status(200).json({
            message: "Users Fetched Successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userService.deleteUser(id);
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }
        res.status(200).json({ message: "User Deleted Successfully" });
    } catch (error) {
        next(error);
    }
};

const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userService.updateUser(id, req.body);
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }
        res.status(200).json({
            message: "User Updated Successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    signUp,
    signIn,
    getUserById,
    getAllUsers,
    deleteUser,
    updateUser
};
