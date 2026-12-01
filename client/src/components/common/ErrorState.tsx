import Button from "@/components/ui/Button";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = "حصلت مشكلة أثناء تحميل البيانات",
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-card border border-danger bg-surface px-4 py-12 text-center"
    >
      <p className="text-danger">{message}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-6" onClick={onRetry}>
          حاول تاني
        </Button>
      )}
    </div>
  );
}
