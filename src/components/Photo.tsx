"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// settle: arrives slightly close and eases back. focus: soft and dim, then sharp.
// drift: moves a little slower than the page (driven by ScrollFx).
type Effect = "settle" | "focus" | "drift";

export default function Photo({ effect, src, alt, width, height, sizes, priority }: {
  effect: Effect; src: string; alt: string; width: number; height: number; sizes: string; priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`fx fx-${effect}${seen ? " in" : ""}`} data-fx={effect === "drift" ? "drift" : undefined}>
      <Image className="whole" src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
    </div>
  );
}
