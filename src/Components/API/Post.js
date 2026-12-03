import { useState } from "react";

const AddProduct = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const addProduct = async (e) => {
    e.preventDefault();

    const newProduct = {
      title: title,
      price: Number(price),
    };

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "https://dummyjson.com/products/add",

        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(newProduct),
        },
      );

      if (!response.ok) {
        throw new Error("Product not added!");
      }

      const data = await response.json();

      setMessage(`Product added! ID: ${data.id}`);

      setTitle("");
      setPrice("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Add Product</h1>

      <form onSubmit={addProduct}>
        <input
          type="text"
          placeholder="Enter product name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
};

export default AddProduct;
