
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

// Generate pages for all products.
export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "The product you are looking for is not in the ShipYard catalog.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: `${product.tagline} ${product.description}`,
  };
}

// Product detail page.
export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  // Show 404 if the product does not exist.
  if (!product) {
    notFound();
  }

  return (
    <main className="container detail-page">
      <Link href="/" className="back-link">
        ← Back to products
      </Link>

      <div className="detail-card">
        <div className="detail-image">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${product.image}`}
            alt={product.name}
            width={1000}
            height={1000}
            priority
            sizes="(max-width: 800px) 90vw, 45vw"
            className="detail-product-image"
          />
        </div>

        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>

          <h1>{product.name}</h1>

          <p className="detail-tagline">
            {product.tagline}
          </p>

          <p className="detail-description">
            {product.description}
          </p>

          <h2 className="detail-price">
            ${product.price}
          </h2>

          <h3>Product features</h3>

          <ul>
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>

          <Link href="/" className="back-button">
            Continue exploring
          </Link>
        </div>
      </div>
    </main>
  );
}
