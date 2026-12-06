import { Link } from "react-router";
import CustomRequestStatusBadge from "@/components/custom-request/CustomRequestStatusBadge";
import { PATHS } from "@/routes/paths";
import type { CustomRequest } from "@/types/customRequest.types";
import { formatDate, formatOrderNumber } from "@/utils/formatOrder";
import { formatPrice } from "@/utils/formatPrice";

export default function CustomRequestCard({ request }: { request: CustomRequest }) {
  return (
    <article className="relative flex flex-col gap-2 rounded-card border border-border bg-surface p-4 transition-shadow focus-within:shadow-card-hover hover:shadow-card-hover">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg">
          {/* The link is stretched over the whole card, so the card is one click target */}
          <Link
            to={PATHS.customRequestDetails(request.id)}
            className="after:absolute after:inset-0 hover:text-primary"
          >
            {request.productType} <bdi dir="ltr">{formatOrderNumber(request.id)}</bdi>
          </Link>
        </h2>
        <CustomRequestStatusBadge status={request.status} />
      </div>

      <p className="text-sm text-muted">{formatDate(request.createdAt)}</p>

      {request.estimatedPrice !== null ? (
        <p className="font-bold text-primary">
          السعر التقديري: {formatPrice(request.estimatedPrice)}
        </p>
      ) : (
        <p className="text-sm text-muted">الطلب لسه تحت المراجعة</p>
      )}
    </article>
  );
}
