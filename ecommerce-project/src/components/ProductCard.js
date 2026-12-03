import { useNavigate } from "react-router-dom";
import Button from "./Button";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card">
      <h3>{product.name}</h3>

      <p>Price: ₹{product.price}</p>

      <p>Category: {product.category}</p>

      <Button onClick={handleViewDetails}>View Details</Button>
    </div>
  );
};

export default ProductCard;
