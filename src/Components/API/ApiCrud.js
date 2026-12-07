import { useState, useEffect } from "react";

const ApiCRUD = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    price: "",
  });

  const [editId, setEditId] = useState(null);

  // GET API
  const getProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("https://dummyjson.com/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      setProducts(data.products);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // POST API
  const addProduct = async () => {
    try {
      setError("");

      const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          price: Number(formData.price),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add product");
      }

      const data = await response.json();

      setProducts([...products, data]);

      setFormData({
        title: "",
        price: "",
      });
    } catch (error) {
      setError(error.message);
    }
  };

  // PUT API
  const updateProduct = async () => {
    try {
      setError("");

      const response = await fetch(`https://dummyjson.com/products/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          price: Number(formData.price),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update product");
      }

      const data = await response.json();

      setProducts(
        products.map((product) => (product.id === editId ? data : product)),
      );

      setEditId(null);

      setFormData({
        title: "",
        price: "",
      });
    } catch (error) {
      setError(error.message);
    }
  };

  // DELETE API
  const deleteProduct = async (id) => {
    try {
      setError("");

      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      setProducts(products.filter((product) => product.id !== id));
    } catch (error) {
      setError(error.message);
    }
  };

  // FORM SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      updateProduct();
    } else {
      addProduct();
    }
  };

  // EDIT PRODUCT
  const handleEdit = (product) => {
    setEditId(product.id);

    setFormData({
      title: product.title,
      price: product.price,
    });
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setEditId(null);

    setFormData({
      title: "",
      price: "",
    });
  };

  return (
    <div className="container">
      <h1>API CRUD Operations</h1>

      {/* FORM */}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Product title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Product price"
          value={formData.price}
          onChange={handleChange}
          min="0"
          required
        />

        <button type="submit">
          {editId !== null ? "Update Product" : "Add Product"}
        </button>

        {editId !== null && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      {/* LOADING */}

      {loading && <p>Loading products...</p>}

      {/* ERROR */}

      {error && <p>{error}</p>}

      {/* PRODUCT LIST */}

      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <h3>{product.title}</h3>

          <p>Price: ₹{product.price}</p>

          <button onClick={() => handleEdit(product)}>Edit</button>

          <button onClick={() => deleteProduct(product.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ApiCRUD;
