import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

interface SectionProps {
  id: string;
  title: string;
  linkTo?: string;
  linkLabel?: string;
  children: ReactNode;
}

export default function Section({
  id,
  title,
  linkTo,
  linkLabel = "عرض الكل",
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-300 px-4 py-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id={headingId} className="text-2xl text-primary">
          {title}
        </h2>
        {linkTo && (
          <Link
            to={linkTo}
            className="inline-flex min-h-11 items-center gap-1 font-medium hover:text-primary"
          >
            {linkLabel}
            {/* In RTL, "forward" points left */}
            <ArrowLeft aria-hidden="true" size={18} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
