import Image from "next/image";

export type GalleryPhoto = { src: string; alt: string; ratio: number; height: number; drop?: number; lift?: number };

// Scrolling down moves sideways past the photos. height and drop are percentages of the screen height.
export default function Gallery({ photos, label }: { photos: GalleryPhoto[]; label: string }) {
  return (
    <section className="gallery" data-fx="pin" aria-label={label}>
      <div className="gallery-stage">
        <div className="gallery-row">
          {photos.map((p) => (
            <div key={p.src} className="gallery-photo" style={{ "--r": p.ratio, "--h": p.height, "--d": p.drop ?? 0 } as React.CSSProperties}>
              <Image src={p.src} alt={p.alt} fill loading="eager" quality={85} sizes="(max-width:768px) 84vw, 60vw" style={{ objectFit: "cover", filter: p.lift ? `brightness(${p.lift})` : undefined }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
