import { useEffect, useState } from "react";
import { useCart } from "../../../backend/context/cart.context.jsx";
import Color from "color";

export const orderLogic = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const { isCartEmpty } = useCart();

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
          const total = data.cart.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
          );
          setTotalPrice(total);
          const count = data.cart.reduce(
            (acc, item) => acc + Number(item.quantity),
            0
          );
          setTotalCount(count);
        }
      } catch (error) {
        console.error("Error fetching cart:", error);
      }
    };

    fetchCart();
  }, []);

  const getColorName = (hex) => {
    try {
      const color = Color(hex);
      return color.keyword().toUpperCase();
    } catch (error) {
      return "Unknown Color";
    }
  };

  return { totalPrice, totalCount, isCartEmpty, cartItems, getColorName };
};
