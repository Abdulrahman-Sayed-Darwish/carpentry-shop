import Button from "@/components/ui/Button";
import { useUpdateOrderPaymentStatus } from "@/hooks/useOrders";
import type { OrderStatus, PaymentStatus } from "@/types/order.types";
import { parseApiError } from "@/utils/errors";

interface OrderPaymentControlProps {
  id: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
}

export function OrderPaymentControl({ id, status, paymentStatus }: OrderPaymentControlProps) {
  const updatePayment = useUpdateOrderPaymentStatus();
  const errorMessage = updatePayment.isError ? parseApiError(updatePayment.error).message : null;

  // The server rejects payment changes on cancelled orders (ORDER_CANCELLED),
  // so the button is not offered at all instead of letting the admin hit an error
  if (status === "cancelled") {
    return <p className="text-muted">الطلب ملغي، مفيش دفع يتسجّل.</p>;
  }

  // Only one useful action at a time: flip to the other state
  const next: PaymentStatus = paymentStatus === "paid" ? "unpaid" : "paid";
  const label = paymentStatus === "paid" ? "إلغاء تسجيل الدفع" : "تسجيل الدفع";

  return (
    <div>
      <Button
        variant={paymentStatus === "paid" ? "secondary" : "primary"}
        loading={updatePayment.isPending}
        onClick={() => updatePayment.mutate({ id, paymentStatus: next })}
      >
        {label}
      </Button>

      {errorMessage && (
        <p role="alert" className="mt-3 text-danger">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
