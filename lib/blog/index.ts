import type { Post } from "./types";
import { ALL } from "./posts";
export * from "./types";
// Para agregar un artículo: poner el .md en /workspace/avenza/blog y correr convert.mjs (regenera lib/blog/posts).
export const posts: Post[] = [...(ALL as Post[])].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
export function fecha(iso: string) { const [y, m, d] = iso.split("-").map(Number); return `${d} de ${MESES[m - 1]} de ${y}`; }
export function fechaLarga(iso: string) { const [y, m, d] = iso.split("-").map(Number); return `${DIAS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${fecha(iso)}`; }
export function corta(iso: string) { const [, m, d] = iso.split("-").map(Number); return `${d} ${MESES[m - 1].slice(0, 3)}`; }
export function readMins(p: Post) { return Math.max(1, Math.round(p.body.split(/\s+/).length / 200)); }
