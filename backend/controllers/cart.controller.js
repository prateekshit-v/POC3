import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

export const addToCart = async (req, res) => {
  const { productId, quantity, price, size, color, name, image } = req.body;
  const userId = req.user.id;

  if (!productId || !quantity || !price || !size || !color || !name || !image) {
    return res.status(400).json({
      success: false,
      message: "Please provide all required fields.",
    });
  }

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId });
    }

    const existingItemIndex = cart.items.findIndex(
      (item) =>
        item.productId.toString() === productId &&
        item.size === size &&
        item.color === color
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      const newCartItem = {
        productId,
        quantity,
        price,
        size,
        color,
        name,
        image,
        category: product.category,
      };

      cart.items.push(newCartItem);
    }

    cart.calculateTotals();
    await cart.save();

    res.status(201).json({ success: true, data: cart });
  } catch (error) {
    console.error("Error adding to cart:", error.message);

    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getCart = async (req, res) => {
  const userId = req.user.id;

  try {
    const cart = await Cart.findOne({ userId });

    if (!cart || cart.items.length === 0) {
      return res.status(200).json({
        success: true,
        cart: [],
      });
    }

    res.status(200).json({
      success: true,
      cart: cart.items,
    });
  } catch (error) {
    console.error("Error fetching cart:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const removeFromCart = async (req, res) => {
  const { itemId } = req.params;
  const userId = req.user.id;

  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found." });
    }
    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
    cart.calculateTotals();
    await cart.save();

    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    console.error("Error removing item:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateCartItemQuantity = async (req, res) => {
  const { itemId } = req.params;
  const { change } = req.body;
  const userId = req.user.id;
  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found." });
    }
    const itemIndex = cart.items.findIndex(
      (item) => item._id.toString() === itemId
    );
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += change;
      if (cart.items[itemIndex].quantity <= 0) {
        cart.items.splice(itemIndex, 1);
      }
      cart.calculateTotals();
      await cart.save();
      return res.status(200).json({ success: true, data: cart });
    }
    res
      .status(404)
      .json({ success: false, message: "Item not found in cart." });
  } catch (error) {
    console.error("Error updating item quantity:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
