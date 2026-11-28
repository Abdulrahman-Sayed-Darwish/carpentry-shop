import type { ReactNode } from "react";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";

interface QueryBoundaryProps {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  onRetry: () => void;
  emptyTitle: string;
  emptyDescription?: string;
  skeleton: ReactNode;
  children: ReactNode;
}

// One place that decides what to render for a data section
export default function QueryBoundary({
  isLoading,
  isError,
  isEmpty,
  onRetry,
  emptyTitle,
  emptyDescription,
  skeleton,
  children,
}: QueryBoundaryProps) {
  if (isLoading) {
    return (
      <div role="status">
        <span className="sr-only">جاري التحميل...</span>
        {skeleton}
      </div>
    );
  }
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) return <EmptyState title={emptyTitle} description={emptyDescription} />;
  return <>{children}</>;
}
