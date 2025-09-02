import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../../../backend/context/cart.context";

export const xivcollectionLogic = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("asc");
  const [product, setProduct] = useState(null);

  const { cartItemsCount, setCartItemsCount, isCartEmpty, setIsCartEmpty } =
    useCart();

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

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/products/previous-year"
        );
        const data = await response.json();

        if (data.success) {
          setProducts(data.data.all);
          setFilteredProducts(data.data.all);
          setTotalCount(data.data.all.length);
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

  const itemsPerPage = 3;
  const displayedProducts = filteredProducts.slice(
    0,
    (currentIndex + 1) * itemsPerPage
  );

  const handleLoadMore = () => {
    setCurrentIndex((prevIndex) => prevIndex + 1);
  };
  const handleLoadLess = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  const handleSortChange = (order) => {
    setSortOrder(order);
    const sortedProducts = [...filteredProducts];
    sortedProducts.sort((a, b) => {
      return order === "asc" ? a.price - b.price : b.price - a.price;
    });
    setFilteredProducts(sortedProducts);
  };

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
    const token = localStorage.getItem("token");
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

  const handleCategoryChange = (category) => {
    setFilterCategory(category);
    if (category === "ALL") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredProducts(filtered);
    }
    setCurrentIndex(0);
  };
  return {
    displayedProducts,
    loading,
    filteredProducts,
    filterCategory,
    addToCart,
    handleLoadMore,
    handleLoadLess,
    handleCategoryChange,
    handleSortChange,
  };
};
