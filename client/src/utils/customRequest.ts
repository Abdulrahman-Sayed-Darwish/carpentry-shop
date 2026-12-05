import { OTHER_PRODUCT_TYPE } from "@/constants/productTypes";
import type { CustomRequestValues } from "@/schemas/customRequest.schemas";
import type {
  CreateCustomRequestPayload,
  CustomRequestDimensions,
} from "@/types/customRequest.types";

// Turns the form strings into the exact payload the server expects.
// Empty optional fields are omitted instead of being sent as "" or 0.
export function buildCustomRequestPayload(
  values: CustomRequestValues,
  designImages: string[],
): CreateCustomRequestPayload {
  const dimensions: CustomRequestDimensions = {};
  if (values.length !== "") dimensions.length = Number(values.length);
  if (values.width !== "") dimensions.width = Number(values.width);
  if (values.height !== "") dimensions.height = Number(values.height);

  return {
    contact: { name: values.name, phone: values.phone },
    productType: values.productType === OTHER_PRODUCT_TYPE ? values.otherType : values.productType,
    dimensions: Object.keys(dimensions).length > 0 ? dimensions : undefined,
    woodType: values.woodType || undefined,
    description: values.description || undefined,
    designImages: designImages.length > 0 ? designImages : undefined,
  };
}
