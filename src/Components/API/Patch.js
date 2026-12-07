import { useState } from "react";

const PatchProduct = () => {
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const updateProduct = async () => {
    try {
      setLoading(true);
      setMessage("");

      const response = await fetch("https://dummyjson.com/products/1", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          price: Number(price),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update product");
      }

      const data = await response.json();

      setMessage(`Price updated successfully: ${data.price}`);
      setPrice("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Update Product Price</h2>

      <input
        type="number"
        placeholder="Enter new price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={updateProduct} disabled={loading}>
        {loading ? "Updating..." : "Update Price"}
      </button>

      <p>{message}</p>
    </div>
  );
};

export default PatchProduct;
