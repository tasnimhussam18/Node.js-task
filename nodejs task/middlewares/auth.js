const util = require("util");
const jwt = require("jsonwebtoken");

const jwtVerifyAsync = util.promisify(jwt.verify);

const authenticate = async (req, res, next) => {
    try {
        const tokenHeader = req.headers.authorization;

        if (!tokenHeader || !tokenHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const token = tokenHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const decryptedPayload = await jwtVerifyAsync(token, process.env.JWT_SECRET);
        req.user = decryptedPayload;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
};

module.exports = authenticate;
