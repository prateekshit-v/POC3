import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../../../backend/context/cart.context";

export const thisweekLogic = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [product, setProduct] = useState(null);
  const { cartItemsCount, setCartItemsCount, isCartEmpty, setIsCartEmpty } =
    useCart();

  const handleNext = () => {
    if (currentIndex + itemsPerPage < products.length) {
      setCurrentIndex((prev) => prev + itemsPerPage);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => Math.max(0, prev - itemsPerPage));
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(window.innerWidth < 768 ? 2 : 4);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/products/new-this-week?page=1`
        );
        const data = await response.json();
        if (data.success) {
          setProducts(data.data);
          setTotalCount(data.data.length);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!id) {
      fetchProducts();
    } else {
      const fetchProduct = async () => {
        try {
          const response = await fetch(
            `http://localhost:5000/api/products/${id}`
          );
          const data = await response.json();

          if (data.success) {
            setProduct(data.data);
          } else {
            console.error("Product not found");
            setProduct(null);
          }
        } catch (error) {
          console.error("Error fetching product:", error);
          setProduct(null);
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    }
  }, [id]);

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

        if (data && Array.isArray(data.cart)) {
          setIsCartEmpty(data.cart.length === 0);
          setCartItemsCount(data.cart.length);
        } else {
          console.error("Unexpected cart data:", data);
        }
      } catch (error) {
        console.error("Error fetching cart data:", error);
      }
    };

    fetchCart();
  }, [setIsCartEmpty, setCartItemsCount]);

  const addToCart = async (product) => {
    if (!product) {
      console.error("Product is null or undefined, cannot add to cart");
      return;
    }

    const cartItem = {
      productId: product._id,
      quantity: 1,
      price: product.price,
      size: product.size[0],
      color: product.color[0],
      name: product.name,
      image: product.images[0],
    };

    try {
      const response = await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(cartItem),
      });

      const data = await response.json();
      if (data.success) {
        alert(`Product added to cart successfully: ${product.name}`);
        setCartItemsCount(cartItemsCount + 1);
        setIsCartEmpty(false);
      } else {
        console.error("Failed to add product to cart:", data.message);
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };
  return {
    totalCount,
    currentIndex,
    itemsPerPage,
    loading,
    products,
    handlePrev,
    handleNext,
    addToCart,
  };
};
