import { useEffect, useState } from "react";

export const favouritesLogic = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavoriteProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/favorites");
        const data = await response.json();

        if (data.success) {
          const productDetails = await Promise.all(
            data.data.map(async (favorite) => {
              const productResponse = await fetch(
                `http://localhost:5000/api/products/${favorite.productId}`
              );
              const productData = await productResponse.json();
              return productData.success ? productData.data : null;
            })
          );
          setProducts(productDetails.filter((product) => product !== null));
        } else {
          console.error("Failed to fetch favorite products");
        }
      } catch (error) {
        console.error("Error fetching favorite products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteProducts();
  }, []);

  return { products, loading };
};
