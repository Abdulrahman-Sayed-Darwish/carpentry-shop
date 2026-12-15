import { useState } from "react";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useUpdateOrderStatus } from "@/hooks/useOrders";
import { ORDER_TRANSITIONS } from "@/types/order.types";
import type { OrderStatus } from "@/types/order.types";
import { parseApiError } from "@/utils/errors";
import { isFinalStatus } from "@/utils/isFinalStatus";
import { ORDER_STATUS_LABELS } from "@/utils/orderLabels";

interface FinalStatusDialog {
  confirmLabel: string;
  message: string;
  tone: "primary" | "danger";
}

// Text for transitions that cannot be undone. The tone is chosen here on purpose:
// the colour of the confirm button (danger or not) is not the colour of the status badge.
const FINAL_STATUS_DIALOG: Partial<Record<OrderStatus, FinalStatusDialog>> = {
  cancelled: {
    confirmLabel: "تأكيد الإلغاء",
    message: "الطلب هيتلغي والمخزون هيرجع، ومينفعش ترجع في القرار ده.",
    tone: "danger",
  },
  delivered: {
    confirmLabel: "تأكيد التسليم",
    message: "الطلب هيتقفل ومينفعش تعدّله بعد كده.",
    tone: "primary",
  },
};

// A final status the server added later still gets a confirmation instead of running silently
const DEFAULT_DIALOG: FinalStatusDialog = {
  confirmLabel: "تأكيد التغيير",
  message: "التغيير ده نهائي ومينفعش ترجع فيه.",
  tone: "danger",
};

interface OrderStatusControlProps {
  id: string;
  status: OrderStatus;
}

export function OrderStatusControl({ id, status }: OrderStatusControlProps) {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | null>(null);
  const updateStatus = useUpdateOrderStatus();

  const errorMessage = updateStatus.isError ? parseApiError(updateStatus.error).message : null;
  const options = ORDER_TRANSITIONS[status];
  const dialog = selectedStatus ? (FINAL_STATUS_DIALOG[selectedStatus] ?? DEFAULT_DIALOG) : null;

  const handleStatusChange = (newStatus: OrderStatus) => {
    if (isFinalStatus(newStatus)) {
      updateStatus.reset(); // clear an old error before showing the dialog
      setSelectedStatus(newStatus);
    } else {
      updateStatus.mutate({ id, status: newStatus }); // mutate() clears the old error itself
    }
  };

  const handleConfirm = () => {
    if (!selectedStatus) return;
    updateStatus.mutate(
      { id, status: selectedStatus },
      { onSuccess: () => setSelectedStatus(null) },
    );
  };

  const handleClose = () => {
    setSelectedStatus(null);
    updateStatus.reset();
  };

  return (
    <div>
      {options.length === 0 ? (
        <p className="text-muted">لا توجد تغييرات متاحة</p>
      ) : (
        <div role="group" aria-label="تغيير حالة الطلب" className="flex flex-wrap gap-2">
          {options.map((newStatus) => (
            <Button
              key={newStatus}
              variant={FINAL_STATUS_DIALOG[newStatus]?.tone === "danger" ? "danger" : "primary"}
              disabled={updateStatus.isPending}
              onClick={() => handleStatusChange(newStatus)}
            >
              {ORDER_STATUS_LABELS[newStatus].label}
            </Button>
          ))}
        </div>
      )}

      {dialog && (
        <ConfirmDialog
          open
          title="تأكيد تغيير حالة الطلب"
          confirmLabel={dialog.confirmLabel}
          tone={dialog.tone}
          loading={updateStatus.isPending}
          onConfirm={handleConfirm}
          onClose={handleClose}
        >
          <p>{dialog.message}</p>
          {errorMessage && (
            <p role="alert" className="mt-3 text-danger">
              {errorMessage}
            </p>
          )}
        </ConfirmDialog>
      )}

      {/* The dialog makes everything behind it unreachable, so outside it the error goes here */}
      {!dialog && errorMessage && (
        <p role="alert" className="mt-3 text-danger">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
