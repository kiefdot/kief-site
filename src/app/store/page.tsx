import StoreView from "./StoreView";
import { getProducts, getSettings } from "@/lib/content";

export const revalidate = 60;

export default async function Store() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  return <StoreView items={products.filter((p) => p.visible)} note={settings.storeNote} />;
}
