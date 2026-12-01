import { Helmet } from "react-helmet-async";
import RegisterForm from "@/components/auth/RegisterForm";
import AuthLayout from "@/components/layout/AuthLayout";
import { siteConfig } from "@/config/siteConfig";

export default function RegisterPage() {
  return (
    <>
      <Helmet>
        <title>{`حساب جديد | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <AuthLayout
        heading="أنشئ حسابك"
        subheading="سجّل لتتابع طلباتك وتبعت طلبات تصنيع مخصوص بصور."
        aside={{
          title: "أهلًا بيك في عيلتنا",
          text: "أثاث خشب طبيعي بتصميمك أنت، من أول فكرة لحد التسليم.",
        }}
      >
        <RegisterForm />
      </AuthLayout>
    </>
  );
}
