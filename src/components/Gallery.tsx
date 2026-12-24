"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/types";

export function Gallery({ items, categories }: { items: GalleryItem[]; categories?: readonly string[] }) {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = filter === "All" ? items : items.filter((i) => i.category === filter);
  const current = index === null ? null : list[index];
  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length));

  useEffect(() => {
    const d = dialog.current;
    if (current && d && !d.open) d.showModal();
    if (!current && d?.open) d.close();
  }, [current]);

  return (
    <>
      {categories && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter images">
          {["All", ...categories].map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={`btn ${filter === c ? "btn-navy" : "bg-mist"}`}>{c}</button>
          ))}
        </div>
      )}
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {list.map((item, i) => (
          <li key={item.src + i}>
            <button type="button" onClick={() => setIndex(i)} className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-mist" aria-label={`Open ${item.title} full screen`}>
              <Image src={item.src} alt={item.title} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-navy/80 px-3 py-2 text-left text-xs text-white">{item.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {!list.length && <p className="py-10 text-center text-gray-600">Images will be added soon.</p>}
      <dialog ref={dialog} onClose={() => setIndex(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white" aria-label="Image preview">
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-3">
              <p className="text-sm">{current.title} ({index! + 1} of {list.length})</p>
              <button type="button" onClick={() => setIndex(null)} className="btn" autoFocus>Close ✕</button>
            </div>
            <div className="relative flex-1"><Image src={current.src} alt={current.title} fill sizes="100vw" className="object-contain" /></div>
            <div className="flex justify-center gap-3 p-4">
              <button type="button" onClick={() => step(-1)} className="btn btn-outline">← Previous</button>
              <button type="button" onClick={() => step(1)} className="btn btn-outline">Next →</button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
