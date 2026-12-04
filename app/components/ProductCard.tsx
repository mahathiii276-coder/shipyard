
import Image from "next/image";
import Link from "next/link";
import { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  const imageSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${product.image}`;
  const thumbnailSrc = imageSrc.replace(/\.jpg$/, "-400.jpg");
  const imageSizes =
    "(max-width: 520px) 90vw, (max-width: 800px) 43vw, 30vw";

  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <div className="product-image">
        <picture>
          <source
            srcSet={`${thumbnailSrc} 400w, ${imageSrc} 800w`}
            sizes={imageSizes}
          />
          <Image
            src={imageSrc}
            alt={product.name}
            width={800}
            height={600}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            sizes={imageSizes}
            className="product-card-image"
          />
        </picture>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h2>{product.name}</h2>
        <p className="product-tagline">{product.tagline}</p>

        <div className="product-bottom">
          <strong>${product.price}</strong>
          <span>View product →</span>
        </div>
      </div>
    </Link>
  );
}
