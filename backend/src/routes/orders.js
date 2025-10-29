import express from "express";
import auth from "../middleware/auth.js";
import * as orderController from "../controllers/orderController.js";

const router = express.Router();

router.post("/", auth, orderController.createOrder);
router.patch("/:id", auth, orderController.updateOrderStatus);
router.post("/:id/mark-paid", auth, orderController.markOrderPaid);
router.get("/:id", auth, orderController.trackOrder);

export default router;