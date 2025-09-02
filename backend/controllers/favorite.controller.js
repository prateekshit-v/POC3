import Favorite from "../models/favorite.model.js";

export const toggleFavorite = async (req, res) => {
  try {
      const { productId } = req.body;

    if (!productId) {
      console.log("No productId provided in the request body");
      return res
        .status(400)
        .json({ success: false, message: "Product ID is required" });
    }

    // Check if the product exists in favorites
    const existingFavorite = await Favorite.findOne({ productId });

    if (existingFavorite) {
      // If the product is already in favorites, remove it
      await Favorite.deleteOne({ productId });
      return res
        .status(200)
        .json({ success: true, message: "Product removed from favorites" });
    }

    // If the product is not in favorites, add it
    const newFavorite = new Favorite({ productId });
    await newFavorite.save();

    return res
      .status(200)
      .json({ success: true, message: "Product added to favorites" });
  } catch (error) {
    console.error("Error toggling favorite:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const checkFavorite = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if the product is in favorites
    const favorite = await Favorite.findOne({ productId: id });

    if (favorite) {
      return res.status(200).json({ success: true });
    } else {
      return res.status(200).json({ success: false });
    }
  } catch (error) {
    console.error("Error checking favorite:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
