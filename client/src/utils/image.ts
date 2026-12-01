// Adds Cloudinary delivery transformations (auto format, auto quality, max width).
// Non-Cloudinary URLs (e.g. placeholders) are returned untouched.
export function optimizeImage(url: string, width = 600): string {
  const marker = "/image/upload/";
  if (!url.includes("res.cloudinary.com") || !url.includes(marker)) return url;
  return url.replace(marker, `${marker}f_auto,q_auto,w_${width}/`);
}
