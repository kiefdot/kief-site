import type { Metadata } from "next";
import EditorialPage, { type Editorial } from "@/components/EditorialPage";

export const metadata: Metadata = { title: "Care", description: "Hemp is a strong fibre that softens as you wear it. A little care goes a long way. Your shirt's own care label comes first.", alternates: { canonical: "/care" } };

const page: Editorial = {
  eyebrow: "Care",
  title: "Wash gently,",
  accent: "keep for years.",
  intro: "A hemp shirt is not at its best on the first day. It softens, settles and takes your shape as you wear and wash it. What follows is how to help it get there. Your shirt's own care label comes first.",
  symbols: [
    { icon: "wash", label: "Cool wash" },
    { icon: "bleach", label: "No bleach" },
    { icon: "shade", label: "Dry in shade" },
    { icon: "dryer", label: "No tumble dry" },
    { icon: "iron", label: "Iron damp" },
  ],
  sections: [
    {
      title: "Washing",
      text: "Not every wear needs a wash. Hang the shirt somewhere airy overnight and it is often ready to go again.\n\nWhen it does need one, button it up, turn it inside out and use cool water with a mild soap, alongside similar colours. By hand is kindest. In a machine, choose the gentle cycle and give it room to move.",
      tip: "Less soap than you think. Leftover soap makes cloth feel stiff.",
    },
    {
      title: "Drying",
      text: "Press the water out without wringing, give it one good shake and smooth the collar, placket and hem with your hands.\n\nThen hang it in the shade. Strong sun fades colour, and a dryer's heat can shrink natural fibre and tire the weave.",
    },
    {
      title: "Ironing",
      text: "Iron while the cloth is still a little damp, on the reverse side, going around the buttons rather than over them.\n\nOr skip it. A relaxed crease is part of how hemp looks, and many people prefer it that way.",
    },
    {
      title: "Keeping",
      text: "Put it away clean and completely dry. Fold it, or use a broad hanger so the shoulders keep their line.\n\nLet it breathe: cotton bags and open shelves are better than sealed plastic.",
    },
  ],
  quote: "Small irregularities in the thread are not faults. They are how you can tell a person was here.",
  troubles: {
    title: "When something happens",
    items: [
      { q: "I spilled something on it", a: "Blot, do not rub. Rinse from the back with cool water as soon as you can, then work in a drop of mild soap with your fingertips. Keep it away from the iron until the mark has gone, because heat can set it." },
      { q: "It feels stiff after washing", a: "This usually eases with wear. Use less soap, rinse well and give it a shake before hanging." },
      { q: "A button is coming loose", a: "Stitch it back before it falls. Wooden buttons also prefer not to sit in water for long, so avoid soaking the shirt overnight." },
      { q: "It creased badly", a: "Hang it in the bathroom while you shower, then smooth it with your hands. For deeper creases, iron it damp." },
    ],
  },
  cta: { label: "Read the journal", href: "/journal/caring-for-hemp" },
};

export default function Page() {
  return <EditorialPage {...page} />;
}
