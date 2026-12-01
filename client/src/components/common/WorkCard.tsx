import type { Work } from "@/types/work.types";
import { optimizeImage } from "@/utils/image";

// Portfolio item: display only (no price, no link)
export default function WorkCard({ work }: { work: Work }) {
  const image = work.images[0];

  return (
    <article className="overflow-hidden rounded-card border border-border bg-surface">
      <div className="aspect-[4/3] bg-background">
        {image ? (
          <img
            src={optimizeImage(image)}
            alt={work.title}
            width={600}
            height={450}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            لا توجد صورة
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-sm text-muted">{work.category.name}</p>
        <h3 className="mt-1 text-lg">{work.title}</h3>
      </div>
    </article>
  );
}
