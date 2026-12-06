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
      className="flex flex-col gap-7"
    >
      {/* Global Form Error Alert */}
      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-danger/30 bg-danger/5 p-3.5 text-sm font-medium text-danger"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger/15 text-xs font-bold"
          >
            !
          </span>
          <p>{formError}</p>
        </div>
      )}

      {/* Section 1: Contact Information */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-primary" />
          <h3 className="text-sm font-bold text-slate-900">بيانات التواصل</h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="الاسم"
            placeholder="اكتب اسمك بالكامل"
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
      </section>

      <hr className="border-border/70" />

      {/* Section 2: Piece Specifications */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-primary" />
          <h3 className="text-sm font-bold text-slate-900">مواصفات القطعة</h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="نوع القطعة"
            error={errors.productType?.message}
            {...register("productType")}
          >
            <option value="">اختار نوع القطعة...</option>
            {PRODUCT_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>

          <Input
            label="نوع الخشب (اختياري)"
            placeholder="زان، موسكي، كونتر..."
            error={errors.woodType?.message}
            {...register("woodType")}
          />
        </div>

        {productType === OTHER_PRODUCT_TYPE && (
          <div className="rounded-xl border border-primary/20 bg-primary/[0.03] p-4">
            <Input
              label="اكتب نوع القطعة"
              placeholder="مثال: وحدة تليفزيون، مكتبة كتب..."
              error={errors.otherType?.message}
              {...register("otherType")}
            />
          </div>
        )}

        {/* Dimensions Box */}
        <fieldset className="rounded-2xl border border-border/80 bg-slate-50/60 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <legend className="text-sm font-semibold text-slate-800">المقاسات التقريبية</legend>
            <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-border ring-inset">
              بالسنتيمتر (اختياري)
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-3">
            <Input
              label="الطول (سم)"
              type="number"
              min={0}
              inputMode="decimal"
              placeholder="0"
              error={errors.length?.message}
              {...register("length")}
            />
            <Input
              label="العرض (سم)"
              type="number"
              min={0}
              inputMode="decimal"
              placeholder="0"
              error={errors.width?.message}
              {...register("width")}
            />
            <Input
              label="الارتفاع (سم)"
              type="number"
              min={0}
              inputMode="decimal"
              placeholder="0"
              error={errors.height?.message}
              {...register("height")}
            />
          </div>
        </fieldset>
      </section>

      <hr className="border-border/70" />

      {/* Section 3: Design Details & Attachments */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-primary" />
          <h3 className="text-sm font-bold text-slate-900">التفاصيل والصور المرجعية</h3>
        </div>

        <Textarea
          label="وصف الطلب (اختياري)"
          placeholder="اكتب تفاصيل التصميم اللي في بالك، الألوان المفضلة، أو أي ملاحظات إضافية..."
          error={errors.description?.message}
          {...register("description")}
        />

        <div className="rounded-2xl border border-dashed border-border bg-slate-50/40 p-4">
          <ImagePicker files={files} onChange={setFiles} disabled={submit.isPending} />
        </div>
      </section>

      {/* Submit Area */}
      <div className="pt-2">
        <Button
          type="submit"
          size="lg"
          disabled={status === "loading"}
          loading={submit.isPending}
          className="w-full shadow-sm transition-all duration-200 hover:shadow-md"
        >
          ابعت الطلب
        </Button>
        <p className="mt-2.5 text-center text-xs text-muted">
          بإرسالك للطلب هيتواصل معاك فريقنا في أقرب وقت لتأكيد التفاصيل والسعر التقديري
        </p>
      </div>
    </form>
  );
}
