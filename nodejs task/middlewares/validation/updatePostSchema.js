const updatePostSchema = (req, res, next) => {
    const { title, content } = req.body;
    const errors = [];

    if (title !== undefined && (typeof title !== "string" || title.trim().length < 1)) {
        errors.push("title must be a non-empty string");
    }

    if (content !== undefined && (typeof content !== "string" || content.trim().length < 1)) {
        errors.push("content must be a non-empty string");
    }

    if (errors.length > 0) {
        return res.status(400).json({ message: errors.join(", ") });
    }

    next();
};

module.exports = updatePostSchema;
