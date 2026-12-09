import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  children: ReactNode;
  confirmLabel: string;
  tone?: "primary" | "danger";
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  tone = "primary",
  loading = false,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // The native dialog traps focus, closes on Esc and tells screen readers it is a dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      // While the request is running, Esc must not close the dialog
      onCancel={(event) => {
        if (loading) event.preventDefault();
      }}
      className="w-full max-w-md rounded-card border border-border bg-surface p-6 text-text backdrop:bg-text/50"
    >
      <h2 id={titleId} className="text-xl text-primary">
        {title}
      </h2>
      <div className="mt-3">{children}</div>

      <div className="mt-6 flex flex-wrap gap-2">
        {/* The safe option comes first: showModal() focuses the first button, so a quick Enter cancels */}
        <Button variant="secondary" disabled={loading} onClick={onClose}>
          رجوع
        </Button>
        <Button
          variant={tone === "danger" ? "danger" : "primary"}
          loading={loading}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
