import { useState } from "react";
import { Helmet } from "react-helmet-async";
import CustomRequestConfirmation from "@/components/custom-request/CustomRequestConfirmation";
import CustomRequestForm from "@/components/custom-request/CustomRequestForm";
import { siteConfig } from "@/config/siteConfig";
import type { CustomRequest } from "@/types/customRequest.types";

export default function CustomRequestPage() {
  const [sent, setSent] = useState<CustomRequest | null>(null);

  return (
    <>
      <Helmet>
        <title>{`طلب تصنيع مخصوص | ${siteConfig.name}`}</title>
        <meta
          name="description"
          content="ابعتلنا مقاسات وتصميم القطعة اللي عايزها وهنتواصل معاك بسعر تقديري"
        />
      </Helmet>

      <div className="mx-auto max-w-2xl px-4 py-8">
        {sent ? (
          <CustomRequestConfirmation request={sent} onReset={() => setSent(null)} />
        ) : (
          <>
            <h1 className="text-3xl text-primary">صمّم قطعتك الفريدة</h1>
            <p className="mt-2 mb-6 text-muted">
              ابعتلنا نوع القطعة والمقاسات وفكرتك، وهنتواصل معاك بسعر تقديري. مش محتاج حساب.
            </p>
            <CustomRequestForm onSuccess={setSent} />
          </>
        )}
      </div>
    </>
  );
}
