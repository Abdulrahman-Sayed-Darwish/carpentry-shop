import Skeleton from "@/components/ui/Skeleton";

// Full-page placeholder shown while the session is being restored
export default function PageLoader() {
  return (
    <div role="status" className="mx-auto max-w-[1200px] px-4 py-8">
      <span className="sr-only">جاري التحميل...</span>
      <Skeleton className="h-10 w-1/3" />
      <Skeleton className="mt-6 h-48 w-full" />
    </div>
  );
}
