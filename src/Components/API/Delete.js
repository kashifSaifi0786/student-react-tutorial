import { useState } from "react";

const DeleteProduct = () => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const deleteProduct = async () => {
    try {
      setLoading(true);
      setMessage("");

      const response = await fetch("https://dummyjson.com/products/1", {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      const data = await response.json();

      setMessage("Product deleted successfully!");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Delete Product</h2>

      <button onClick={deleteProduct} disabled={loading}>
        {loading ? "Deleting..." : "Delete Product"}
      </button>

      <p>{message}</p>
    </div>
  );
};

export default DeleteProduct;
