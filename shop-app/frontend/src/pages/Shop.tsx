import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";

export const Shop = () => {
  return (
    <div>
      <h1>Shop</h1>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};