export function Stitch() {
  return <div className="stitch-wrap" data-fx="sew" aria-hidden="true"><div className="stitch" /></div>;
}

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="note reveal">{children}</p>;
}

export function ShirtSketch() {
  return (
    <svg viewBox="0 0 200 200" className="sketch" aria-hidden="true">
      <path d="M72 34 L40 48 L22 88 L47 99 L56 80 L54 170 Q100 175 147 169 L144 80 L153 99 L178 87 L160 48 L128 34 Q116 46 100 46 Q84 46 72 34 Z" />
      <path d="M72 34 L84 62 L100 46 L116 62 L128 34 M100 46 L101 171" />
      <path d="M116 86 L134 85 L133 104 L125 108 L117 104 Z" />
      <path className="run" d="M58 163 Q100 168 143 162 M27 86 L48 95 M173 85 L153 95" />
      <circle cx="107" cy="78" r="2" /><circle cx="107" cy="102" r="2" /><circle cx="107" cy="126" r="2" /><circle cx="108" cy="150" r="2" />
    </svg>
  );
}
