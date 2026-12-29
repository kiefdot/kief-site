import "server-only";
import { readJSON } from "./store";
import { seedPosts } from "./posts";

export type Product = { id: string; name: string; description: string; price: string; sizes: string; count: string; image: string; visible: boolean; ready?: boolean };
export type Post = { slug: string; title: string; category: string; excerpt: string; body: string; cover: string; photoNeeded: string; published: boolean };
export type Settings = { announcement: string; popupOn: boolean; popupTitle: string; popupText: string; popupCode: string; storeNote: string };

const seedProducts: Product[] = [
  { id: "himal", name: "Himal", description: "Inspired by elevation and stillness. A piece shaped by quiet strength — minimal, grounded, and enduring.", price: "", sizes: "", count: "0/5", image: "", visible: true },
  { id: "terra", name: "Terra", description: "Rooted in earth. Warm, raw, and textured — reflecting the natural irregularities of the material itself.", price: "", sizes: "", count: "0/5", image: "", visible: true },
  { id: "fog", name: "Fog", description: "Soft, muted, and transitional. A piece that sits between presence and absence — subtle but intentional.", price: "", sizes: "", count: "0/5", image: "", visible: true },
];

export const seedSettings: Settings = {
  announcement: "",
  popupOn: true,
  popupTitle: "10% off your first Kief shirt",
  popupText: "Join the list to hear when Cycle One opens, and take 10% off your first order.",
  popupCode: "KIEF10",
  storeNote: "Be the first to know when Cycle One opens.",
};

export const getProducts = () => readJSON<Product[]>("products", seedProducts);
export const getPosts = () => readJSON<Post[]>("posts", seedPosts);
export const getSettings = async () => ({ ...seedSettings, ...(await readJSON<Partial<Settings>>("settings", {})) });
