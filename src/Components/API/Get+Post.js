import { useState, useEffect } from "react";

const initialForm = {
  title: "",
  price: "",
  brand: "",
  category: "",
};

const GetPost = () => {
  const [products, setProducts] = useState([]);
  const [data, setData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // GET API
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products!");
        }

        const result = await response.json();

        setProducts(result.products);
      } catch (error) {
        setMessage(error.message);
      }
    };

    getProducts();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value,
    });
  };

  // POST API
  const addProduct = async (e) => {
    e.preventDefault();

    const newProduct = {
      ...data,
      price: Number(data.price),
    };

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (!response.ok) {
        throw new Error("Product not added!");
      }

      const result = await response.json();

      setProducts([...products, result]);

      setMessage(`Product added successfully! ID: ${result.id}`);

      setData(initialForm);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>API Products</h1>

      <form onSubmit={addProduct}>
        <input
          type="text"
          name="title"
          placeholder="Product Name"
          value={data.title}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Product Price"
          value={data.price}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="brand"
          placeholder="Product Brand"
          value={data.brand}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Product Category"
          value={data.category}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>

      <p>{message}</p>

      <h2>Product List</h2>

      {products.map((product) => (
        <div key={product.id}>
          <p>
            <b>Title: {product.title}</b>
          </p>

          <p>Brand: {product.brand}</p>

          <p>Category: {product.category}</p>

          <p>Price: ₹{product.price}</p>

          <hr />
        </div>
      ))}
    </div>
  );
};

export default GetPost;
