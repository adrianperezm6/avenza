import { posts } from "./index";
import { ALL_EN } from "./posts-en";
import type { PostEn } from "./types";

/** Artículos en inglés, en el mismo orden que los españoles (fecha desc., luego slug). */
export const postsEn: PostEn[] = posts.map((p) => {
  const e = ALL_EN.find((x) => x.esSlug === p.slug);
  if (!e) throw new Error(`Falta la traducción al inglés de ${p.slug}`);
  return e;
});
export const getPostEn = (slug: string) => postsEn.find((p) => p.slug === slug);
