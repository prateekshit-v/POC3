import express from "express";

import {
  addToCart,
  getCart,
  removeFromCart,
  updateCartItemQuantity,
} from "../controllers/cart.controller.js";
import authmiddleware from "../middleware/middleware.js";

const router = express.Router();

router.post("/add", authmiddleware, addToCart);
router.get("/detail", authmiddleware, getCart);
router.delete("/remove/:itemId", authmiddleware, removeFromCart);
router.patch("/update/:itemId", authmiddleware, updateCartItemQuantity);

export default router;
