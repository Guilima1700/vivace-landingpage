import { mapsEmbedUrl } from "@/lib/brand";

export function VivaceMap() {
  return <iframe
    className="vivace-map"
    src={mapsEmbedUrl}
    title="Mapa da Vivace Joias na Rua Augusto Maynard, 104, Itabaiana"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />;
}
