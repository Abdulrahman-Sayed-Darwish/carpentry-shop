import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import ImagePicker from "@/components/custom-request/ImagePicker";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { OTHER_PRODUCT_TYPE, PRODUCT_TYPE_OPTIONS } from "@/constants/productTypes";
import { useSubmitCustomRequest } from "@/hooks/useCustomRequests";
import { customRequestSchema } from "@/schemas/customRequest.schemas";
import type { CustomRequestValues } from "@/schemas/customRequest.schemas";
import { useAuthStore } from "@/store/auth.store";
import type { CustomRequest } from "@/types/customRequest.types";
import { applyApiError } from "@/utils/formErrors";

const FIELDS = [
  "name",
  "phone",
  "productType",
  "otherType",
  "length",
  "width",
  "height",
  "woodType",
  "description",
] as const;

// The server reports nested keys; the form uses flat names
const ALIASES = {
  "contact.name": "name",
  "contact.phone": "phone",
  "dimensions.length": "length",
  "dimensions.width": "width",
  "dimensions.height": "height",
} as const;

export default function CustomRequestForm({
  onSuccess,
}: {
  onSuccess: (request: CustomRequest) => void;
}) {
  const status = useAuthStore((state) => state.status);
  const submit = useSubmitCustomRequest();
  const [files, setFiles] = useState<File[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = useForm<CustomRequestValues>({
    resolver: zodResolver(customRequestSchema),
    defaultValues: {
      name: "",
      phone: "",
      productType: "",
      otherType: "",
      length: "",
      width: "",
      height: "",
      woodType: "",
      description: "",
    },
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const productType = watch("productType");

  function onSubmit(values: CustomRequestValues) {
    setFormError(null);

    submit.mutate(
      { values, files },
      {
        onSuccess,
        onError: (error) => setFormError(applyApiError(error, setError, FIELDS, ALIASES)),
      },
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-label="طلب تصنيع مخصوص"
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 md:p-6"
    >
      {formError && (
        <p role="alert" className="rounded-field border border-danger p-3 text-sm text-danger">
          {formError}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="الاسم"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="رقم التليفون"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          placeholder="01012345678"
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>

      <Select label="نوع القطعة" error={errors.productType?.message} {...register("productType")}>
        <option value="">اختار...</option>
        {PRODUCT_TYPE_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>

      {productType === OTHER_PRODUCT_TYPE && (
        <Input
          label="اكتب نوع القطعة"
          error={errors.otherType?.message}
          {...register("otherType")}
        />
      )}

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium">المقاسات بالسنتيمتر (اختياري)</legend>
        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label="الطول"
            type="number"
            min={0}
            inputMode="decimal"
            error={errors.length?.message}
            {...register("length")}
          />
          <Input
            label="العرض"
            type="number"
            min={0}
            inputMode="decimal"
            error={errors.width?.message}
            {...register("width")}
          />
          <Input
            label="الارتفاع"
            type="number"
            min={0}
            inputMode="decimal"
            error={errors.height?.message}
            {...register("height")}
          />
        </div>
      </fieldset>

      <Input
        label="نوع الخشب (اختياري)"
        placeholder="زان، موسكي، ..."
        error={errors.woodType?.message}
        {...register("woodType")}
      />

      <Textarea
        label="وصف الطلب (اختياري)"
        placeholder="اكتب تفاصيل التصميم اللي في بالك"
        error={errors.description?.message}
        {...register("description")}
      />

      <ImagePicker files={files} onChange={setFiles} disabled={submit.isPending} />

      <Button type="submit" size="lg" disabled={status === "loading"} loading={submit.isPending}>
        ابعت الطلب
      </Button>
    </form>
  );
}
