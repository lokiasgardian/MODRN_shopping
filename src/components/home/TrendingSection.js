import { products } from "../../data/products";
import ProductCard from "../product/ProductCard";

function TrendingSection() {
  return (
    <section className="trending" id="trending">
      <div className="section-head">
        <h2>Trending Now</h2>
        <p>Selected pieces people are loving this week.</p>
      </div>
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default TrendingSection;
