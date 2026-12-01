import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

// Shows every page when few, otherwise first, last and a window around the current one
function getPageItems(page: number, totalPages: number): (number | "gap-start" | "gap-end")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  const items: (number | "gap-start" | "gap-end")[] = [1];

  if (start > 2) items.push("gap-start");
  for (let p = start; p <= end; p++) items.push(p);
  if (end < totalPages - 1) items.push("gap-end");
  items.push(totalPages);

  return items;
}

const baseClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-field border px-3";

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="التنقل بين الصفحات" className="mt-8">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        <li>
          <button
            type="button"
            className={`${baseClass} border-border bg-surface disabled:opacity-50`}
            disabled={page <= 1}
            aria-label="الصفحة السابقة"
            onClick={() => onChange(page - 1)}
          >
            {/* In RTL, "previous" points right */}
            <ChevronRight aria-hidden="true" size={18} />
          </button>
        </li>

        {getPageItems(page, totalPages).map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <button
                type="button"
                aria-label={`الصفحة ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={`${baseClass} ${
                  item === page
                    ? "border-primary bg-primary font-bold text-surface"
                    : "border-border bg-surface hover:text-primary"
                }`}
                onClick={() => onChange(item)}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={item} aria-hidden="true" className="px-1 text-muted">
              …
            </li>
          ),
        )}

        <li>
          <button
            type="button"
            className={`${baseClass} border-border bg-surface disabled:opacity-50`}
            disabled={page >= totalPages}
            aria-label="الصفحة التالية"
            onClick={() => onChange(page + 1)}
          >
            {/* In RTL, "next" points left */}
            <ChevronLeft aria-hidden="true" size={18} />
          </button>
        </li>
      </ul>
    </nav>
  );
}
