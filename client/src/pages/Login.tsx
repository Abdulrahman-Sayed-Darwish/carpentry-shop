import { Helmet } from "react-helmet-async";
import LoginForm from "@/components/auth/LoginForm";
import AuthLayout from "@/components/layout/AuthLayout";
import { siteConfig } from "@/config/siteConfig";

export default function LoginPage() {
  return (
    <>
      <Helmet>
        <title>{`تسجيل الدخول | ${siteConfig.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <AuthLayout
        heading="أهلًا بعودتك"
        subheading="سجّل دخولك لتتابع طلباتك وتطلب تصميمك المخصوص."
        aside={{
          title: "وحشتنا!",
          text: "كمّل من حيث وقفت: طلباتك ومنتجاتك المفضلة في انتظارك.",
        }}
      >
        <LoginForm />
      </AuthLayout>
    </>
  );
}
