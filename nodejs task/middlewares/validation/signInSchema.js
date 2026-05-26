const signInSchema = (req, res, next) => {
    const { email, password } = req.body;
    const errors = [];

    if (!email) {
        errors.push("email is required");
    }

    if (!password) {
        errors.push("password is required");
    }

    if (errors.length > 0) {
        return res.status(400).json({ message: errors.join(", ") });
    }

    next();
};

module.exports = signInSchema;
