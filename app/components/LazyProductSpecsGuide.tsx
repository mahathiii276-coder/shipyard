"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ProductSpecsGuide = dynamic(
  () => import("./ProductSpecsGuide"),
  {
    loading: () => (
      <section className="specs-guide-loading" role="status" aria-live="polite">
        Loading product specifications...
      </section>
    ),
  },
);

export default function LazyProductSpecsGuide() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      {isNearViewport ? (
        <ProductSpecsGuide />
      ) : (
        <section className="specs-guide-loading" aria-busy="true">
          Product specifications load as you reach this section.
        </section>
      )}
    </div>
  );
}
