import Image from "next/image";

// A photo that fills the screen, then pulls back on scroll until all of it is visible.
export default function Showcase({ src, alt, ratio, priority }: { src: string; alt: string; ratio: number; priority?: boolean }) {
  return (
    <section className="showcase" data-fx="show" data-ratio={ratio}>
      <div className="showcase-stage">
        <div className="showcase-photo" style={{ "--r": ratio } as React.CSSProperties}>
          <Image src={src} alt={alt} fill priority={priority} loading={priority ? undefined : "eager"} quality={85} sizes="(max-width:768px) 250vw, 100vw" style={{ objectFit: "cover" }} />
        </div>
      </div>
    </section>
  );
}
