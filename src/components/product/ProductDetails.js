import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../../data/products";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState("M");
  const [isAdded, setIsAdded] = useState(false);
  const product = products.find((p) => p.id === parseInt(id, 10));

  const productInsights = {
    1: {
      about:
        "A geometric statement shirt with breathable fabric and a crisp silhouette for day-to-night styling.",
      owner: "Designed by our in-house studio for modern everyday layering."
    },
    2: {
      about:
        "A lightweight top built for warm weather, pairing soft linen touch with easy movement.",
      owner: "Selected by our owner team for comfort-first weekend looks."
    },
    3: {
      about:
        "Classic oxford structure with a cleaner finish that works for office, travel, and smart casual days.",
      owner: "Part of our founder's daily essentials shortlist."
    },
    4: {
      about:
        "Relaxed tailoring with a premium drape for polished style without losing comfort.",
      owner: "Picked from a small-batch run reviewed by our quality lead."
    }
  };

  if (!product) return <h2>Product Not Found</h2>;

  const productInfo = productInsights[product.id] || {
    about: "A versatile premium piece made for everyday confidence and comfort.",
    owner: "Approved by our team for quality, fit, and long-term wear."
  };

  const similarProducts = products
    .filter((item) => item.id !== product.id)
    .sort(
      (a, b) =>
        Math.abs(a.price - product.price) - Math.abs(b.price - product.price)
    )
    .slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1300);
  };

  return (
    <div className="product-details">
      <img src={product.image} alt={product.name} />
      <div className="product-content">
        <p className="product-label">Modern essential</p>
        <h2>{product.name}</h2>
        <p className="product-price">${product.price}</p>
        <p className="product-copy">{productInfo.about}</p>
        <p className="owner-note">{productInfo.owner}</p>
        <div className="size-row">
          {["S", "M", "L"].map((size) => (
            <button
              key={size}
              className={`size-btn ${selectedSize === size ? "active" : ""}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
        <button onClick={handleAdd}>
          {isAdded ? "Added to Cart" : "Add To Cart"}
        </button>
        <div className="similar-products">
          <h3>More Like This</h3>
          <div className="similar-grid">
            {similarProducts.map((item) => (
              <Link key={item.id} to={`/product/${item.id}`} className="similar-card">
                <img src={item.image} alt={item.name} />
                <h4>{item.name}</h4>
                <p>${item.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
