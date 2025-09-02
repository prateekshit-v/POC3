import { useEffect, useState } from "react";
import { useCart } from "../../../backend/context/cart.context.jsx";

export const displayorderLogic = () => {
  const [cartItems, setCartItems] = useState([]);
  const { isCartEmpty } = useCart();
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchCart = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/cart/detail", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();

        if (data.success) {
          setCartItems(data.cart);
          const favoriteResponse = await fetch(
            "http://localhost:5000/api/favorites"
          );
          const favoriteData = await favoriteResponse.json();
          const initialFavorites = {};
          favoriteData.data.forEach((fav) => {
            initialFavorites[fav.productId] = true;
          });

          setFavorites(initialFavorites);
        }
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    fetchCart();
  }, []);

  const toggleFavorite = async (productId) => {
    try {
      const response = await fetch("http://localhost:5000/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: productId,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setFavorites((prevFavorites) => ({
          ...prevFavorites,
          [productId]: !prevFavorites[productId],
        }));
      } else {
        console.error(
          "Failed to toggle favorite:",
          data.message || "Unknown error"
        );
        alert(`Error: ${data.message || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
      alert("An unexpected error occurred while toggling favorite.");
    }
  };
  const removeItem = async (itemId) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `http://localhost:5000/api/cart/remove/${itemId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      if (data.success) {
        setCartItems(cartItems.filter((item) => item._id !== itemId));
      }
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const updateQuantity = async (itemId, change) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `http://localhost:5000/api/cart/update/${itemId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ change }),
        }
      );
      const data = await response.json();
      if (data.success) {
        setCartItems(
          cartItems.map((item) =>
            item._id === itemId
              ? { ...item, quantity: item.quantity + change }
              : item
          )
        );
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };
  return {
    isCartEmpty,
    cartItems,
    favorites,
    removeItem,
    updateQuantity,
    toggleFavorite,
  };
};
