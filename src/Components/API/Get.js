import { useState, useEffect } from "react";

const Get = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState("true");
  const [error, setError] = useState("");

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Something went wrong!");
        }

        const data = await response.json();

        setProducts(data.products);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    getProducts();

    // fetch("https://dummyjson.com/products")
    //   .then((response) => {
    //     if (!response.ok) {
    //       throw new Error("Something went wrong");
    //     }

    //     return response.json();
    //   })

    //   .then((data) => {
    //     setProducts(data.products);
    //     setLoading(false);
    //   })

    //   .catch((error) => {
    //     setError(error.message);
    //     setLoading(false);
    //   });
  }, []);

  if (loading) {
    return <h2>loading</h2>;
  }
  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h2> API Products </h2>
      {products.length === 0 ? (
        <p>No product found</p>
      ) : (
        products.map((product) => (
          <div key={product.id}>
            <p>
              <b> Title: {product.title}</b>
            </p>
            <p>Brand: {product.brand}</p>
            <p>Category: {product.category}</p>
            <p> Price: ₹{product.price}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Get;
