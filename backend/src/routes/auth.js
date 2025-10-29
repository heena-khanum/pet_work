import express from "express";
import { body } from "express-validator";
import validate from "../middleware/validate.js";
import * as authController from "../controllers/authController.js";

const router = express.Router();

router.post(
  "/signup",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 })
  ],
  validate,
  authController.signup
);

router.post(
  "/login",
  [body("email").isEmail(), body("password").exists()],
  validate,
  authController.login
);

router.post("/logout", authController.logout);

export default router;