import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLogin } from "@/hooks/useAuth";
import { PATHS } from "@/routes/paths";
import { loginSchema } from "@/schemas/auth.schemas";
import type { LoginValues } from "@/schemas/auth.schemas";
import { useAuthStore } from "@/store/auth.store";
import { applyApiError } from "@/utils/formErrors";

export default function LoginForm() {
  const location = useLocation();
  const sessionExpired = useAuthStore((state) => state.sessionExpired);
  const login = useLogin();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  function onSubmit(values: LoginValues) {
    setFormError(null);
    login.mutate(values, {
      onError: (error) => setFormError(applyApiError(error, setError, ["identifier", "password"])),
    });
  }

  return (
    <>
      {sessionExpired && (
        <p
          role="status"
          className="mb-4 rounded-field border border-warning p-3 text-sm text-warning"
        >
          انتهت جلستك، سجّل دخول تاني
        </p>
      )}

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {formError && (
          <p role="alert" className="rounded-field border border-danger p-3 text-sm text-danger">
            {formError}
          </p>
        )}

        <Input
          label="اسم المستخدم أو الإيميل"
          autoComplete="username"
          error={errors.identifier?.message}
          {...register("identifier")}
        />
        <Input
          label="الباسورد"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />

        <Button type="submit" loading={login.isPending}>
          دخول
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        معندكش حساب؟{" "}
        <Link
          to={PATHS.register}
          state={location.state}
          className="font-medium text-primary underline"
        >
          سجّل حساب جديد
        </Link>
      </p>
    </>
  );
}
