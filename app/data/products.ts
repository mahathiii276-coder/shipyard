export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: string;
  image: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Move freely. Go further.",
    price: 129,
    category: "Footwear",
    image: "/products/wave-runner.jpg",
    description: "Comfortable running shoes made for daily use and long walks.",
    specs: ["Lightweight design", "Breathable material", "Flexible sole"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Sound without limits.",
    price: 89,
    category: "Audio",
    image: "/products/pulse-buds.jpg",
    description: "Wireless earbuds with clear sound and a compact charging case.",
    specs: ["Bluetooth connection", "Touch controls", "Long battery life"],
  },
  {
    id: "smart-watch",
    name: "Smart Watch",
    tagline: "Stay connected.",
    price: 159,
    category: "Wearables",
    image: "/products/smart-watch.jpg",
    description: "A smart watch to track your activity and daily routine.",
    specs: ["Activity tracking", "Heart rate monitor", "Water resistant"],
  },
  {
    id: "mini-drone",
    name: "Mini Drone",
    tagline: "See the world differently.",
    price: 199,
    category: "Gadgets",
    image: "/products/mini-drone.jpg",
    description: "A compact drone for fun flights and aerial photos.",
    specs: ["Compact design", "HD camera", "Easy controls"],
  },
  {
    id: "street-sneakers",
    name: "Street Sneakers",
    tagline: "Your style. Your streets.",
    price: 109,
    category: "Footwear",
    image: "/products/street-sneakers.jpg",
    description: "Everyday sneakers that match comfort with street style.",
    specs: ["Soft cushioning", "Durable upper", "Rubber outsole"],
  },
  {
    id: "boom-speaker",
    name: "Boom Speaker",
    tagline: "Bring the beat.",
    price: 119,
    category: "Audio",
    image: "/products/boom-speaker.jpg",
    description: "A portable speaker made for music at home or outdoors.",
    specs: ["Portable design", "Wireless audio", "Rechargeable battery"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}