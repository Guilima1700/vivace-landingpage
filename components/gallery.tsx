"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import type { Photo } from "@/lib/catalog";

export function Gallery({ photos, name }: { photos: Photo[]; name: string }) {
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = photos[selected];
  const multiple = photos.length > 1;

  function changePhoto(direction: number) {
    setSelected((current) => (current + direction + photos.length) % photos.length);
    setZoomed(false);
  }

  return <div className="gallery" role="group" aria-label={`Galeria de ${name}`}>
    <button type="button" className="gallery-main" onClick={() => { dialog.current?.showModal(); setOpen(true); }} aria-label={`Ampliar foto de ${name}`} aria-haspopup="dialog">
      <Image key={photo.src} src={photo.src} alt={photo.alt} fill quality={90} loading="eager" sizes="(max-width: 850px) 92vw, 48vw" />
      <span className="round-button gallery-zoom"><ZoomIn size={19} strokeWidth={1.5} aria-hidden /></span>
    </button>
    {multiple && <div className="gallery-thumbs" role="group" aria-label="Selecionar fotografia">
      {photos.map((item, index) => <button type="button" key={item.src} aria-pressed={index === selected}
        aria-label={`Foto ${index + 1}: ${item.alt}`} onClick={() => { setSelected(index); setZoomed(false); }}>
        <Image src={item.src} alt="" fill sizes="72px" />
      </button>)}
    </div>}
    <dialog ref={dialog} className="lightbox" aria-label={`Fotografias de ${name}`} onClose={() => { setOpen(false); setZoomed(false); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") changePhoto(-1);
        if (event.key === "ArrowRight") changePhoto(1);
      }}>
      <div className="lightbox__bar">
        <p role="status">Foto {selected + 1} de {photos.length}</p>
        <form method="dialog"><button className="round-button" aria-label="Fechar galeria"><X size={21} aria-hidden /></button></form>
      </div>
      <button type="button" className={`lightbox__image ${zoomed ? "lightbox__image--zoomed" : ""}`} onClick={() => setZoomed((value) => !value)}
        aria-label={zoomed ? "Reduzir ampliação" : "Aumentar ampliação"} aria-pressed={zoomed}>
        {open && <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="85vw" quality={90} />}
        <span className="round-button gallery-zoom">{zoomed ? <ZoomOut size={19} aria-hidden /> : <ZoomIn size={19} aria-hidden />}</span>
      </button>
      {multiple && <div className="lightbox__navigation">
        <button type="button" className="round-button" onClick={() => changePhoto(-1)} aria-label="Foto anterior"><ArrowLeft size={20} aria-hidden /></button>
        <button type="button" className="round-button" onClick={() => changePhoto(1)} aria-label="Próxima foto"><ArrowRight size={20} aria-hidden /></button>
      </div>}
    </dialog>
  </div>;
}
