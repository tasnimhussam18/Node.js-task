const signUpSchema = (req, res, next) => {
    const { name, email, password, age } = req.body;
    const errors = [];

    if (!name || typeof name !== "string" || name.trim().length < 2) {
        errors.push("name is required and must be at least 2 characters");
    }

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!email || !emailRegex.test(email)) {
        errors.push("a valid email is required");
    }

    if (!password || password.length < 6) {
        errors.push("password is required and must be at least 6 characters");
    }

    if (age !== undefined && (isNaN(age) || Number(age) < 1)) {
        errors.push("age must be a positive number");
    }

    if (errors.length > 0) {
        return res.status(400).json({ message: errors.join(", ") });
    }

    next();
};

module.exports = signUpSchema;
