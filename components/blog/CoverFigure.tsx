import { COVERS } from "@/lib/blog/covers";

/** Portada real (PNG) de un artículo, con el mismo <figure class="np-fig"> y figcaption que Halftone. Sin prefijo "Fig. 1 ·". */
export function CoverFigure({ slug, width, caption }: { slug: string; width: number | string; caption: string }) {
  const c = COVERS[slug];
  return (
    <figure className="np-fig" style={{ width }}>
      <img src={c.src} alt={caption} width={1200} height={630} style={{ display: "block", width: "100%", height: "auto" }} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
