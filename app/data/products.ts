export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  image: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    image: "/products/wave-runner.svg",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4f7cff",
    image: "/products/trail-blazer.svg",
    description:
      "Built for muddy paths and rocky trails with deep lugs and a sturdy toe guard.",
    specs: ["Deep lug sole", "Toe guard", "Water-resistant", "All-terrain grip"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    image: "/products/pulse-buds.svg",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#8854ff",
    image: "/products/echo-speaker.svg",
    description:
      "Small enough to toss in a backpack, loud enough for study sessions or outdoor hangouts.",
    specs: ["360° sound", "12h playtime", "Bluetooth 5.3", "Lanyard loop"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#2bb673",
    image: "/products/time-keeper.svg",
    description:
      "Tracks steps, workouts, sleep, and daily goals with a bright screen.",
    specs: ["7-day battery", "Step & sleep tracker", "50m water-resistant", "Swappable strap"],
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    tagline: "A tiny action camera for any adventure.",
    price: 119,
    category: "Gadgets",
    emoji: "📷",
    accent: "#ff7a45",
    image: "/products/clip-cam.svg",
    description:
      "Clips onto bags or shirts to capture smooth video hands-free.",
    specs: ["4K video", "Pocket size", "Magnetic clip", "USB-C fast charge"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}