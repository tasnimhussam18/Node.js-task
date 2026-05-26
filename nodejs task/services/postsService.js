const User = require("../models/userModel");
const Post = require("../models/postModel");
const APIError = require("../utils/APIError");

const normalizeId = (value) => {
    if (value == null) return null;

    if (typeof value === "string") {
        return value;
    }

    if (typeof value === "number" || typeof value === "bigint") {
        return String(value);
    }

    if (typeof value === "object") {
        if (typeof value.toHexString === "function") {
            return value.toHexString();
        }

        if (typeof value._id !== "undefined") {
            return normalizeId(value._id);
        }

        if (typeof value.toString === "function") {
            return value.toString();
        }
    }

    return String(value);
};

const getLegacyUserId = async (userId) => {
    const users = await User.find().sort({ _id: 1 }).lean();
    const currentUserIndex = users.findIndex((user) => String(user._id) === String(userId));

    if (currentUserIndex === -1) {
        return null;
    }

    return currentUserIndex + 1;
};

const buildOwnerStatus = async (post, userId) => {
    const normalizedUserId = normalizeId(userId);
    const postOwnerIds = [normalizeId(post.userId), normalizeId(post.user_id)];

    if (postOwnerIds.includes(normalizedUserId)) {
        return true;
    }

    if (typeof post.user_id !== "undefined") {
        const legacyUserId = await getLegacyUserId(userId);
        return String(post.user_id) === String(legacyUserId);
    }

    return false;
};

const createPost = async ({ title, content }, userId) => {
    const post = await Post.create({ title, content, userId });
    return post;
};

const getAllPosts = async (userId) => {
    const posts = await Post.find().populate("userId", "name email");

    const ownerStatuses = await Promise.all(
        posts.map((post) => buildOwnerStatus(post.toObject(), userId))
    );

    return posts.map((post, index) => {
        const postObj = post.toObject();
        postObj.isOwner = ownerStatuses[index];
        return postObj;
    });
};

const getPostById = async (id, userId) => {
    const post = await Post.findById(id).populate("userId", "name email");
    if (!post) return null;

    const postObj = post.toObject();
    postObj.isOwner = await buildOwnerStatus(postObj, userId);
    return postObj;
};

const updatePostById = async (id, data, userId) => {
    const post = await Post.findById(id);
    if (!post) return null;

    if (post.userId.toString() !== userId.toString()) {
        throw new APIError("Forbidden", 403);
    }

    const updatedPost = await Post.findByIdAndUpdate(id, data, { new: true });
    return updatedPost;
};

const deletePostById = async (id, userId) => {
    const post = await Post.findById(id);
    if (!post) return null;

    if (post.userId.toString() !== userId.toString()) {
        throw new APIError("Forbidden", 403);
    }

    const deletedPost = await Post.findByIdAndDelete(id);
    return deletedPost;
};

module.exports = {
    createPost,
    getAllPosts,
    getPostById,
    updatePostById,
    deletePostById
};
