import type { Order } from "@/types/order.types";

export default function ShippingInfo({
  order,
}: {
  order: Pick<Order, "shippingAddress" | "notes">;
}) {
  const { name, phone, address } = order.shippingAddress;

  return (
    <section
      aria-labelledby="shipping-heading"
      className="rounded-card border border-border bg-surface p-4"
    >
      <h2 id="shipping-heading" className="mb-4 text-xl">
        بيانات التوصيل
      </h2>
      <dl className="flex flex-col gap-2">
        <div className="flex gap-2">
          <dt className="font-medium">الاسم:</dt>
          <dd>{name}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">التليفون:</dt>
          <dd>
            <bdi dir="ltr">{phone}</bdi>
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">العنوان:</dt>
          <dd>{address}</dd>
        </div>
        {order.notes && (
          <div className="flex gap-2">
            <dt className="font-medium">ملاحظات:</dt>
            <dd className="whitespace-pre-line">{order.notes}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}
