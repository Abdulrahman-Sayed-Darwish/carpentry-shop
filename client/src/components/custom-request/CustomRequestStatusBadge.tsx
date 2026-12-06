import Badge from "@/components/ui/Badge";
import type { CustomRequestStatus } from "@/types/customRequest.types";
import { CUSTOM_REQUEST_STATUS_LABELS } from "@/utils/customRequestLabels";

export default function CustomRequestStatusBadge({ status }: { status: CustomRequestStatus }) {
  const { label, tone } = CUSTOM_REQUEST_STATUS_LABELS[status];
  return <Badge tone={tone}>{label}</Badge>;
}
