export default function Reviews({ productName }: { productName: string }) {
  return (
    <section aria-label={`Reviews for ${productName}`}>
      <h2>Reviews</h2>
      <p>Customer reviews for {productName} are coming soon.</p>
    </section>
  );
}
