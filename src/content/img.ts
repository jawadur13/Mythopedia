export type ImageSize =
  | "square_hd"
  | "square"
  | "portrait_4_3"
  | "portrait_16_9"
  | "landscape_4_3"
  | "landscape_16_9";

// Returns the path to a pre-generated image bundled with the site.
// `key` is the filename stem under public/images (e.g. "art-reverse-gravity").
// `prompt`/`size` are kept only as documentation of how the image was made.
export function img(key: string, _prompt?: string, _size?: ImageSize): string {
  return `${import.meta.env.BASE_URL}images/${key}.jpg`;
}
