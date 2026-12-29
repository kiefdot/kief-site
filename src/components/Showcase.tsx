import Image from "next/image";

// "Opening": the photo starts as a small window and opens on scroll until all of it is visible.
export default function Showcase({ src, alt, ratio }: { src: string; alt: string; ratio: number }) {
  return (
    <section className="showcase" data-fx="pin">
      <div className="showcase-stage">
        <div className="showcase-photo" style={{ "--r": ratio } as React.CSSProperties}>
          <Image src={src} alt={alt} fill loading="eager" quality={85} sizes="100vw" style={{ objectFit: "cover" }} />
        </div>
      </div>
    </section>
  );
}
