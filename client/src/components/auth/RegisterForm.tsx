import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useRegister } from "@/hooks/useAuth";
import { PATHS } from "@/routes/paths";
import { registerSchema } from "@/schemas/auth.schemas";
import type { RegisterValues } from "@/schemas/auth.schemas";
import { applyApiError } from "@/utils/formErrors";

export default function RegisterForm() {
  const location = useLocation();
  const registerUser = useRegister();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  function onSubmit(values: RegisterValues) {
    setFormError(null);
    registerUser.mutate(values, {
      onError: (error) =>
        setFormError(applyApiError(error, setError, ["username", "email", "password"])),
    });
  }

  return (
    <>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {formError && (
          <p role="alert" className="rounded-field border border-danger p-3 text-sm text-danger">
            {formError}
          </p>
        )}

        <Input
          label="اسم المستخدم"
          autoComplete="username"
          error={errors.username?.message}
          {...register("username")}
        />
        <Input
          label="الإيميل"
          type="email"
          autoComplete="email"
          dir="ltr"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="الباسورد"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />

        <Button type="submit" loading={registerUser.isPending}>
          إنشاء الحساب
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        عندك حساب؟{" "}
        <Link
          to={PATHS.login}
          state={location.state}
          className="font-medium text-primary underline"
        >
          سجّل دخول
        </Link>
      </p>
    </>
  );
}
