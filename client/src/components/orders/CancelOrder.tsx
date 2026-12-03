import { useState } from "react";
import Button from "@/components/ui/Button";
import { useCancelOrder } from "@/hooks/useOrders";
import { parseApiError } from "@/utils/errors";

export default function CancelOrder({ orderId }: { orderId: string }) {
  const cancel = useCancelOrder();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleCancel() {
    setError(null);
    cancel.mutate(orderId, {
      onSuccess: () => setConfirming(false),
      onError: (err) => {
        setError(parseApiError(err).message);
        setConfirming(false);
      },
    });
  }

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <p role="alert" className="rounded-field border border-danger p-3 text-sm text-danger">
          {error}
        </p>
      )}

      {confirming ? (
        <div role="alert" className="rounded-field border border-warning p-3">
          <p className="mb-3 font-medium">متأكد إنك عايز تلغي الطلب؟ مينفعش ترجع فيه.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="danger" loading={cancel.isPending} onClick={handleCancel}>
              تأكيد الإلغاء
            </Button>
            <Button
              variant="secondary"
              disabled={cancel.isPending}
              onClick={() => setConfirming(false)}
            >
              رجوع
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="secondary" onClick={() => setConfirming(true)}>
          إلغاء الطلب
        </Button>
      )}
    </div>
  );
}
