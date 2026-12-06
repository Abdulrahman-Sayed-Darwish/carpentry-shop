import { Award, ImageOff } from "lucide-react";
import type { Work } from "@/types/work.types";
import { optimizeImage } from "@/utils/image";

// Portfolio item: display only (no price, no link)
export default function WorkCard({ work }: { work: Work }) {
  const image = work.images[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md">
      {/* Portfolio Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100/80">
        {image ? (
          <img
            src={optimizeImage(image)}
            alt={work.title}
            width={600}
            height={450}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
            <ImageOff aria-hidden="true" size={24} className="opacity-45" />
            <span className="text-xs font-medium">لا توجد صورة</span>
          </div>
        )}

        {/* Subtle Dark Gradient Overlay on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top Category Badge Overlay */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-border/60 bg-surface/90 px-3 py-1 text-[11px] font-bold text-text shadow-2xs backdrop-blur-xs">
            {work.category.name}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
        <h3 className="line-clamp-2 text-base leading-snug font-bold text-text transition-colors duration-200 group-hover:text-primary sm:text-lg">
          {work.title}
        </h3>

        <div className="mt-auto flex items-center gap-1.5 border-t border-border/60 pt-3 text-xs font-semibold text-muted">
          <Award aria-hidden="true" size={14} className="shrink-0 text-primary" />
          <span>تنفيذ خاص من أعمالنا</span>
        </div>
      </div>
    </article>
  );
}
