const { Router } = require("express");
const usersController = require("../controllers/usersController");
const authenticate = require("../middlewares/auth");
const restrictTo = require("../middlewares/restrictTo");
const signUpSchema = require("../middlewares/validation/signUpSchema");
const signInSchema = require("../middlewares/validation/signInSchema");

const router = Router();

// public routes
router.post("/sign-up", signUpSchema, usersController.signUp);
router.post("/sign-in", signInSchema, usersController.signIn);

// admin-only routes
router.get("/", authenticate, restrictTo(["admin"]), usersController.getAllUsers);
router.get("/:id", authenticate, restrictTo(["admin"]), usersController.getUserById);
router.patch("/:id", authenticate, restrictTo(["admin"]), usersController.updateUser);
router.delete("/:id", authenticate, restrictTo(["admin"]), usersController.deleteUser);

module.exports = router;
