const { rateLimit } = require("express-rate-limit");

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (req, res, next) =>
        res.status(429).json({
            message: "Too Many Requests"
        }),
});

module.exports = limiter;
