const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const util = require("util");

const jwtSignAsync = util.promisify(jwt.sign);

const signUp = async ({ name, email, password, age }) => {
    // hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await User.create({
        name,
        email,
        password: hashedPassword,
        age
    });

    // exclude password from returned object
    const userObj = createdUser.toObject();
    delete userObj.password;
    return userObj;
};

const getUserById = async (id) => {
    const user = await User.findById(id).select("-password");
    return user;
};

const getAllUsers = async (query) => {
    const { page = 1, limit = 10 } = query;
    const skip = (page - 1) * limit;

    const users = await User.find().select("-password").skip(skip).limit(Number(limit));
    const totalCount = await User.countDocuments();

    const pagination = {
        page: Number(page),
        limit: Number(limit),
        totalCount,
        totalPages: Math.ceil(totalCount / limit)
    };

    return { users, pagination };
};

const deleteUser = async (id) => {
    const user = await User.findOneAndDelete({ _id: id });
    return user;
};

const updateUser = async (id, data) => {
    const update = {
        name: data.name,
        age: data.age
    };

    // only hash and update password if a new one is provided
    if (data.password) {
        update.password = await bcrypt.hash(data.password, 10);
    }

    const user = await User.findByIdAndUpdate(id, update, { new: true }).select("-password");
    return user;
};

const validateCredentails = async ({ email, password }) => {
    // fetch user WITH password for comparison
    const user = await User.findOne({ email });
    if (!user) return null;

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return null;

    return user;
};

const generateJWT = async (user) => {
    const payload = {
        userId: user._id,
        email: user.email,
        role: user.role
    };

    const options = { expiresIn: "1h" };
    const secret = process.env.JWT_SECRET;
    const token = await jwtSignAsync(payload, secret, options);
    return token;
};

module.exports = {
    signUp,
    getUserById,
    getAllUsers,
    deleteUser,
    updateUser,
    validateCredentails,
    generateJWT
};
