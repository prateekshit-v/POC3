import express from "express";
import {
  checkFavorite,
  toggleFavorite,
} from "../controllers/favorite.controller.js";
import Favorite from "../models/favorite.model.js";


const router = express.Router();

router.get("/check/:id", checkFavorite);
router.post("/", toggleFavorite);
router.get("/", async (req, res) => {
    try {
      const favorites = await Favorite.find()
      return res.status(200).json({ success: true, data: favorites });
    } catch (error) {
      console.error("Error fetching favorites:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
});


export default router;
