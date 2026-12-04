"use client";

import { useState } from "react";
import { products } from "../data/products";

export default function ProductSpecsGuide() {
  const [expandedProductId, setExpandedProductId] = useState<string | null>(
    null,
  );

  return (
    <section className="specs-guide" aria-labelledby="specs-guide-title">
      <div className="specs-guide-heading">
        <p className="eyebrow">MAKE THE RIGHT CHOICE</p>
        <h2 id="specs-guide-title">Compare product features</h2>
      </div>

      <div className="specs-guide-list">
        {products.map((product) => {
          const isExpanded = expandedProductId === product.id;
          const specsId = `specs-${product.id}`;

          return (
            <article className="specs-guide-item" key={product.id}>
              <button
                type="button"
                className="specs-guide-toggle"
                aria-expanded={isExpanded}
                aria-controls={specsId}
                onClick={() =>
                  setExpandedProductId(isExpanded ? null : product.id)
                }
              >
                <span>
                  {product.name} <span>({product.category})</span>
                </span>
                <span>{isExpanded ? "Hide features" : "View features"}</span>
              </button>
              {isExpanded && (
                <ul id={specsId}>
                  {product.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
