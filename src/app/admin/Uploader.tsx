"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Shrinks the photo in the browser first, so large camera files upload without trouble.
export default function Uploader() {
  const [msg, setMsg] = useState("");
  const router = useRouter();
  async function onFiles(files: FileList | null) {
    for (const file of Array.from(files || [])) {
      setMsg(`Uploading ${file.name}…`);
      try {
        const img = await createImageBitmap(file);
        const k = Math.min(1, 2200 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
        const small = await new Promise<Blob>((ok) => c.toBlob((b) => ok(b!), "image/jpeg", 0.85));
        const data = new FormData();
        data.set("file", small, file.name);
        const r = await fetch("/api/upload", { method: "POST", body: data });
        if (!r.ok) throw new Error();
        setMsg("Uploaded.");
      } catch { setMsg(`${file.name} did not upload. Use a JPG, PNG or WebP photo.`); return; }
    }
    router.refresh();
  }
  return (
    <label className="drop">
      <strong>Add pictures</strong>
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => onFiles(e.target.files)} />
      <span role="status">{msg}</span>
    </label>
  );
}
