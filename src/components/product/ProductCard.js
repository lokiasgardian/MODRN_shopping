import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <div className="card-meta">
        <span className="rating">Rating {product.rating}</span>
      </div>
      <h4>{product.name}</h4>
      <p className="price">${product.price}</p>
      <button onClick={() => navigate(`/product/${product.id}`)}>Quick View</button>
    </div>
  );
}

export default ProductCard;
