import { useState } from "react";
import { optimizeImage } from "@/utils/image";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-card border border-border bg-background text-muted">
        لا توجد صورة
      </div>
    );
  }

  return (
    <div>
      <div className="aspect-[4/3] overflow-hidden rounded-card border border-border bg-background">
        <img
          src={optimizeImage(images[selected], 1000)}
          alt={`${name} (صورة ${selected + 1} من ${images.length})`}
          width={1000}
          height={750}
          // The main image is the largest thing on screen, so load it right away
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {images.map((image, index) => (
            <li key={image}>
              <button
                type="button"
                aria-label={`عرض الصورة ${index + 1} من ${images.length}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className={`block h-16 w-16 overflow-hidden rounded-field border-2 ${
                  index === selected ? "border-primary" : "border-border"
                }`}
              >
                <img
                  src={optimizeImage(image, 200)}
                  alt=""
                  width={200}
                  height={200}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
