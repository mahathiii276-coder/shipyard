
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 ERROR</p>
      <h1>Product not found</h1>
      <p>Sorry, we could not find the product you are looking for.</p>
      <Link href="/">Return to homepage</Link>
    </main>
  );
}
