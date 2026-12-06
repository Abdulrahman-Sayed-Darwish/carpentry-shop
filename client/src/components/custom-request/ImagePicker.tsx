import { useId, useState } from "react";
import type { ChangeEvent } from "react";
import { X } from "lucide-react";
import { Link, useLocation } from "react-router";
import { PATHS } from "@/routes/paths";
import { useAuthStore } from "@/store/auth.store";
import { ALLOWED_IMAGE_TYPES, MAX_IMAGES, addImageFiles, formatFileSize } from "@/utils/imageFiles";

interface ImagePickerProps {
  files: File[];
  onChange: (files: File[]) => void;
  disabled?: boolean;
}

export default function ImagePicker({ files, onChange, disabled = false }: ImagePickerProps) {
  const status = useAuthStore((state) => state.status);
  const location = useLocation();
  const inputId = useId();
  const helpId = `${inputId}-help`;
  const [errors, setErrors] = useState<string[]>([]);

  // Wait for the silent refresh before deciding what to show
  if (status === "loading") return null;

  // The server accepts customer uploads from logged-in users only
  if (status === "guest") {
    return (
      <p className="rounded-field border border-border bg-background p-3 text-sm text-muted">
        عايز ترفع صور للتصميم؟{" "}
        <Link
          to={PATHS.login}
          state={{ from: `${location.pathname}${location.search}` }}
          className="font-medium text-primary underline"
        >
          سجّل دخول
        </Link>{" "}
        الأول، أو ابعت الطلب من غير صور وهنتواصل معاك.
      </p>
    );
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(event.target.files ?? []);
    event.target.value = ""; // lets the user pick the same file again after removing it
    if (picked.length === 0) return;

    const result = addImageFiles(files, picked);
    setErrors(result.errors);
    onChange(result.files);
  }

  function removeFile(file: File) {
    setErrors([]);
    onChange(files.filter((item) => item !== file));
  }

  return (
    <div>
      <label htmlFor={inputId} className="mb-1 block text-sm font-medium">
        صور التصميم (اختياري، حتى {MAX_IMAGES} صور)
      </label>
      <input
        id={inputId}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(",")}
        multiple
        disabled={disabled || files.length >= MAX_IMAGES}
        aria-describedby={helpId}
        onChange={handleChange}
        className="block w-full text-sm file:me-3 file:min-h-11 file:cursor-pointer file:rounded-field file:border-0 file:bg-primary file:px-4 file:font-bold file:text-surface hover:file:bg-primary-dark disabled:opacity-50"
      />
      <p id={helpId} className="mt-1 text-sm text-muted">
        JPG أو PNG أو WebP، وحجم الصورة لحد 5MB
      </p>

      {errors.length > 0 && (
        <ul role="alert" className="mt-2 flex flex-col gap-1 text-sm text-danger">
          {errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      {files.length > 0 && (
        <ul aria-label="الصور المختارة" className="mt-3 flex flex-col gap-2">
          {files.map((file) => (
            <li
              key={`${file.name}-${file.size}-${file.lastModified}`}
              className="flex items-center justify-between gap-2 rounded-field border border-border bg-surface px-3 py-1"
            >
              <span className="min-w-0 truncate text-sm">
                <bdi dir="ltr">{file.name}</bdi>
                <span className="ms-2 text-muted">({formatFileSize(file.size)})</span>
              </span>
              <button
                type="button"
                disabled={disabled}
                aria-label={`حذف الصورة ${file.name}`}
                onClick={() => removeFile(file)}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-field hover:text-danger disabled:opacity-50"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
