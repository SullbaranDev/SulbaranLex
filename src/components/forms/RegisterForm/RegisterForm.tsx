"use client";
import { useState } from "react";
import { useForm, FormProvider, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerUser } from "@/src/actions/auth";
import { useRouter } from "next/navigation";
import { useDebouncedFetch } from "@/src/hooks/useDebouncedFetch";
import { useUI } from "@/src/hooks/useUI";
import { registerSchema, RegisterFormData } from "@/src/lib/schemas/auth";
import {
  InputUsername,
  InputPassword,
  InputEmail,
  InputNumber,
  InputFirstName,
  InputMiddleName,
  InputLastName,
  InputSecondLastName,
} from "@/src/components/ui/Inputs/InputBase/InputTypes";
import { AgePicker } from "@/src/components/ui/Inputs/AgePicker/AgePicker";

export function RegisterForm() {
  const router = useRouter();
  const { addToast } = useUI();
  const [authError, setAuthError] = useState<string | null>(null);
  const [focusedFields, setFocusedFields] = useState<Record<string, boolean>>(
    {}
  );

  const methods = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur", // 🚀 Optimización: valida al salir del campo
    defaultValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      secondLastName: "",
      username: "",
      email: "",
      confirmEmail: "",
      password: "",
      confirmPassword: "",
      phone: "",
    },
  });

  const {
    handleSubmit,
    control,
    setError,
    trigger,
    formState: { errors },
  } = methods;

  const usernameValue = useWatch({ control, name: "username" });
  const emailValue = useWatch({ control, name: "email" });

  // 🔎 Verificación de disponibilidad (API)
  const { data: usernameAvailable, loading: checkingUsername } =
    useDebouncedFetch<boolean>("/api/check-username", {
      delay: 500,
      skip: !usernameValue,
    });
  const { data: emailAvailable, loading: checkingEmail } =
    useDebouncedFetch<boolean>("/api/check-email", {
      delay: 500,
      skip: !emailValue,
    });

  const handleFocus = (field: string) =>
    setFocusedFields((p) => ({ ...p, [field]: true }));
  const handleBlur = (field: keyof RegisterFormData) => {
    setFocusedFields((p) => ({ ...p, [field]: false }));
    trigger(field);
  };

  const onSubmit = async (data: RegisterFormData) => {
    setAuthError(null);

    // Validaciones de disponibilidad asíncrona
    if (usernameAvailable === false) {
      setError("username", { message: "Usuario no disponible" });
      return;
    }
    if (emailAvailable === false) {
      setError("email", { message: "Correo ya registrado" });
      return;
    }

    try {
      const result = await registerUser(data);
      if (!result.success) {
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
          message: "¡Éxito! Redirigiendo...",
        });
        setTimeout(() => router.push("/login"), 2000);
      }
    } catch (err) {
      setAuthError("Error inesperado de conexión.");
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 max-w-2xl mx-auto px-4"
      >
        {authError && (
          <div className="text-red-600 text-sm text-center font-bold p-2 bg-red-50 rounded">
            {authError}
          </div>
        )}

        {/* SECCIÓN: DATOS PERSONALES */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold border-b pb-1">
            Datos Personales
          </h2>

          {/* Nombres: Se apilan en móvil, 2 columnas en MD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Controller
              name="firstName"
              control={control}
              render={({ field }) => (
                <InputFirstName
                  {...field}
                  label="Nombre"
                  // 🛡️ MANTENEMOS LA LÓGICA DE BORDER ROJO
                  error={
                    !focusedFields.firstName ? errors.firstName : undefined
                  }
                  // 🚀 SOLUCIÓN: Ejecutamos AMBAS funciones
                  onFocus={(e) => {
                    field.onBlur(); // Notifica a React Hook Form
                    handleFocus("firstName"); // Tu lógica de estado para el error
                    // El onFocus interno del InputBase se ejecutará
                    // automáticamente porque viene en el {...field} si usas RHF correctamente,
                    // o si el componente lo tiene cableado internamente como el tuyo.
                  }}
                  onBlur={(e) => {
                    field.onBlur();
                    handleBlur("firstName");
                  }}
                />
              )}
            />
            <Controller
              name="middleName"
              control={control}
              render={({ field }) => (
                <InputMiddleName
                  {...field}
                  label="2do Nombre"
                  onFocus={() => handleFocus("middleName")}
                  onBlur={() => handleBlur("middleName")}
                  error={errors.middleName}
                />
              )}
            />
          </div>

          {/* Apellidos: Se apilan en móvil, 2 columnas en MD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Controller
              name="lastName"
              control={control}
              render={({ field }) => (
                <InputLastName
                  {...field}
                  label="1er Apellido"
                  onFocus={() => handleFocus("lastName")}
                  onBlur={() => handleBlur("lastName")}
                  error={errors.lastName}
                />
              )}
            />
            <Controller
              name="secondLastName"
              control={control}
              render={({ field }) => (
                <InputSecondLastName
                  {...field}
                  label="2do Apellido"
                  onFocus={() => handleFocus("secondLastName")}
                  onBlur={() => handleBlur("secondLastName")}
                  error={errors.secondLastName}
                />
              )}
            />
          </div>
        </div>

        {/* SECCIÓN: CREDENCIALES */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold border-b pb-1">Credenciales</h2>
          <Controller
            name="username"
            control={control}
            render={({ field }) => (
              <InputUsername
                {...field}
                label="Usuario"
                checking={checkingUsername}
                available={usernameAvailable}
                onBlur={() => handleBlur("username")}
                error={
                  !focusedFields.username
                    ? errors.username ||
                      (usernameAvailable === false
                        ? { type: "validate", message: "No disponible" }
                        : undefined)
                    : undefined
                }
              />
            )}
          />

          {/* Correos: 1 col móvil / 2 cols desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <InputEmail
                  {...field}
                  label="Correo"
                  checking={checkingEmail}
                  available={emailAvailable}
                  onBlur={() => handleBlur("email")}
                  error={errors.email}
                />
              )}
            />
            <Controller
              name="confirmEmail"
              control={control}
              render={({ field }) => (
                <InputEmail
                  {...field}
                  label="Confirmar Correo"
                  onBlur={() => handleBlur("confirmEmail")}
                  error={errors.confirmEmail}
                />
              )}
            />
          </div>

          {/* Passwords: 1 col móvil / 2 cols desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <InputPassword
                  {...field}
                  label="Contraseña"
                  onBlur={() => handleBlur("password")}
                  error={errors.password}
                />
              )}
            />
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <InputPassword
                  {...field}
                  label="Confirmar"
                  onBlur={() => handleBlur("confirmPassword")}
                  error={errors.confirmPassword}
                />
              )}
            />
          </div>
        </div>

        {/* SECCIÓN: OTROS DATOS */}
        {/* Usamos grid-cols-1 para que se apilen por defecto */}
        {/* md:grid-cols-2 hará que se pongan en línea a partir de 768px */}
        <div className="space-y-4">
          {/* Este div asegura que ambos estén uno encima del otro SIEMPRE */}

          <div>
            <AgePicker label="Fecha de Nacimiento" name="age" />
          </div>

          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <InputNumber
                {...field}
                label="Teléfono"
                type="tel"
                onBlur={() => handleBlur("phone")}
                error={errors.phone}
              />
            )}
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-bold shadow-md active:scale-[0.98]"
        >
          Crear Cuenta Jurídica
        </button>
      </form>
    </FormProvider>
  );
}
