"use client";

import { useState } from "react";
import { useForm, FormProvider, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import {
  InputLoginUserOrEmail,
  InputPassword,
} from "@/src/components/ui/Inputs/InputBase/InputTypes";
import { useDebouncedFetch } from "@/src/hooks/useDebouncedFetch";
import { useUI } from "@/src/hooks/useUI";
import { loginUser } from "@/src/actions/auth"; // Crearemos esta acción ahora

const loginSchema = z.object({
  userOrEmail: z.string().min(1, "El usuario o correo es requerido"),
  password: z.string().min(1, "La contraseña es requerida"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const { addToast } = useUI();
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const methods = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { userOrEmail: "", password: "" },
  });

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  const userOrEmailValue = useWatch({ control, name: "userOrEmail" });

  // Verifica si el usuario existe mientras escribe (UX excelente)
  const { data: userExists, loading: checkingUser } =
    useDebouncedFetch<boolean>(
      "/api/check-user", // Deberás crear esta API simple que busque en Prisma
      {
        delay: 500,
        skip: !userOrEmailValue || userOrEmailValue.length < 3,
      }
    );

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setAuthError(null);

    try {
      const result = await loginUser(data);

      if (!result?.success) {
        setAuthError(result.error);
        addToast({
          id: crypto.randomUUID(),
          type: "error",
          message: result.error,
        });
      } else {
        addToast({
          id: crypto.randomUUID(),
          type: "success",
          message: "¡Bienvenido de nuevo!",
        });
        // Redirigir al dashboard o home
        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      setAuthError("Error de conexión con el servidor");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {authError && (
          <div className="bg-red-50 border-l-4 border-red-500 p-3 text-red-700 text-sm font-medium">
            {authError}
          </div>
        )}

        <Controller
          name="userOrEmail"
          control={control}
          render={({ field }) => (
            <InputLoginUserOrEmail
              {...field}
              label="Usuario o Email"
              checking={checkingUser}
              available={userExists}
              error={errors.userOrEmail}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <InputPassword
              {...field}
              label="Contraseña"
              error={errors.password}
            />
          )}
        />

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-4 rounded-lg font-bold text-white transition-all ${
            isLoading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 shadow-lg active:scale-95"
          }`}
        >
          {isLoading ? "Validando..." : "Entrar a mi cuenta"}
        </button>
      </form>
    </FormProvider>
  );
}
