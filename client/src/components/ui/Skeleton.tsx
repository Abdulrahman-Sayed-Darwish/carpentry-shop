// Decorative placeholder shown while data loads
export default function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`animate-pulse rounded-field bg-border ${className}`} />
  );
}
