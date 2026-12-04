
import type { Metadata } from "next";
import LazyProductSpecsGuide from "./components/LazyProductSpecsGuide";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "Explore Products | ShipYard",
  description:
    "Discover ShipYard's collection of footwear, audio, wearables, and gadgets, with details to help find your next everyday essential.",
};

export default function Home() {
  return (
    <main className="container">
      <header className="hero">
        <p className="eyebrow">THE FUTURE OF SHOPPING</p>
        <h1>Find your next favourite thing.</h1>
        <p>
          Explore our collection of useful gadgets, everyday essentials,
          and products made for your lifestyle.
        </p>
      </header>

      <section className="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Explore products</h2>
          </div>
          <span>{products.length} products</span>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index === 0}
            />
          ))}
        </div>
      </section>

      <LazyProductSpecsGuide />
    </main>
  );
}
