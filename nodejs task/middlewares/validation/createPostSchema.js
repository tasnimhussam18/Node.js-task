const createPostSchema = (req, res, next) => {
    const { title, content } = req.body;
    const errors = [];

    if (!title || typeof title !== "string" || title.trim().length < 1) {
        errors.push("title is required");
    }

    if (!content || typeof content !== "string" || content.trim().length < 1) {
        errors.push("content is required");
    }

    if (errors.length > 0) {
        return res.status(400).json({ message: errors.join(", ") });
    }

    next();
};

module.exports = createPostSchema;
