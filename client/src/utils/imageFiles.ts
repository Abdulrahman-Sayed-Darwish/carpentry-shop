// Same limits the server enforces on POST /uploads/custom (docs/api.md).
// This is only a convenience check: the server stays the final authority.
export const MAX_IMAGES = 5;
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_TYPES: readonly string[] = ["image/jpeg", "image/png", "image/webp"];

function isSameFile(a: File, b: File): boolean {
  return a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;
}

// Adds the picked files to the current list, skipping invalid ones and explaining why
export function addImageFiles(
  current: File[],
  incoming: File[],
): { files: File[]; errors: string[] } {
  const files = [...current];
  const errors: string[] = [];

  for (const file of incoming) {
    if (files.some((existing) => isSameFile(existing, file))) continue; // same file picked twice

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      errors.push(`${file.name}: النوع غير مدعوم (JPG أو PNG أو WebP فقط)`);
      continue;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      errors.push(`${file.name}: الحجم أكبر من 5MB`);
      continue;
    }
    if (files.length >= MAX_IMAGES) {
      errors.push(`أقصى عدد ${MAX_IMAGES} صور`);
      break;
    }
    files.push(file);
  }

  return { files, errors };
}

// 1536000 -> "1.5 MB", 40000 -> "39 KB"
export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
