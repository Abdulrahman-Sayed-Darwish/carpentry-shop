import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { useCreateOrder } from "@/hooks/useOrders";
import { checkoutSchema } from "@/schemas/checkout.schemas";
import type { CheckoutValues } from "@/schemas/checkout.schemas";
import { useCartStore } from "@/store/cart.store";
import type { Order } from "@/types/order.types";
import { applyApiError } from "@/utils/formErrors";

interface CheckoutFormProps {
  canSubmit: boolean; // false while the cart has problems (out of stock, loading...)
  onSuccess: (order: Order) => void;
}

// Server field errors arrive with these dotted keys (e.g. "shippingAddress.phone")
const SERVER_FIELDS = [
  "shippingAddress.name",
  "shippingAddress.phone",
  "shippingAddress.address",
  "notes",
] as const;

export default function CheckoutForm({ canSubmit, onSuccess }: CheckoutFormProps) {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clear);
  const createOrder = useCreateOrder();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { shippingAddress: { name: "", phone: "", address: "" }, notes: "" },
  });

  function onSubmit(values: CheckoutValues) {
    setFormError(null);

    createOrder.mutate(
      {
        // Only ids and quantities: the server calculates the prices
        items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
        shippingAddress: values.shippingAddress,
        notes: values.notes || undefined,
      },
      {
        onSuccess: (order) => {
          // Clear the cart and show the confirmation in the same tick (React batches both)
          clearCart();
          onSuccess(order);
        },
        onError: (error) => setFormError(applyApiError(error, setError, SERVER_FIELDS)),
      },
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-label="بيانات التوصيل"
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 md:p-6"
    >
      <h2 className="text-xl">بيانات التوصيل</h2>

      {formError && (
        <p role="alert" className="rounded-field border border-danger p-3 text-sm text-danger">
          {formError}
        </p>
      )}

      <Input
        label="الاسم بالكامل"
        autoComplete="name"
        error={errors.shippingAddress?.name?.message}
        {...register("shippingAddress.name")}
      />
      <Input
        label="رقم التليفون"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        dir="ltr"
        placeholder="01012345678"
        error={errors.shippingAddress?.phone?.message}
        {...register("shippingAddress.phone")}
      />
      <Input
        label="العنوان بالتفصيل"
        autoComplete="street-address"
        error={errors.shippingAddress?.address?.message}
        {...register("shippingAddress.address")}
      />
      <Textarea label="ملاحظات (اختياري)" error={errors.notes?.message} {...register("notes")} />

      <Button type="submit" size="lg" disabled={!canSubmit} loading={createOrder.isPending}>
        تأكيد الطلب
      </Button>
    </form>
  );
}
