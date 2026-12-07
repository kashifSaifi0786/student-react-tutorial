import { useState } from "react";

const PutProduct = () => {
  const [data, setData] = useState({
    title: "",
    price: "",
    brand: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const updateProduct = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch("https://dummyjson.com/products/1", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: data.title,
          price: Number(data.price),
          brand: data.brand,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update product");
      }

      const result = await response.json();

      setMessage(`Product updated: ${result.title}`);
      setData({
        title: "",
        price: "",
        brand: "",
      });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Update Product</h2>

      <form onSubmit={updateProduct}>
        <input
          type="text"
          name="title"
          placeholder="Enter title"
          value={data.title}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Enter price"
          value={data.price}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="brand"
          placeholder="Enter brand"
          value={data.brand}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update Product"}
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
};

export default PutProduct;
