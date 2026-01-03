import { z } from "zod";

const noSpecialCharsRegex = /^[a-zA-Z0-9]+$/;
const PhoneRegex = /^\+?\d*$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).{12,}$/;

export const registerSchema = z.object({
  firstName: z.string().min(1, "Campo obligatorio").max(63).regex(noSpecialCharsRegex, "Sin caracteres especiales"),
  middleName: z.string().max(63).optional().or(z.literal("")),
  lastName: z.string().min(1, "Campo obligatorio").max(100).regex(noSpecialCharsRegex, "Sin caracteres especiales"),
  secondLastName: z.string().max(100).optional().or(z.literal("")),
  username: z.string().min(4, "Mínimo 4 caracteres").max(15).regex(noSpecialCharsRegex, "Sin caracteres especiales"),
  email: z.email("Correo inválido"),
  confirmEmail: z.string().min(1, "Confirma tu correo"),
  password: z.string().min(12, "Mínimo 12 caracteres").regex(passwordRegex, "Debe incluir mayúscula, número y símbolo"),
  confirmPassword: z.string().min(1, "Confirma tu contraseña"),
  age: z.date({ message: "Selecciona tu fecha de nacimiento" }).refine((date) => {
    const today = new Date();
    const age = today.getFullYear() - date.getFullYear();
    return age >= 18;
  }, "Debes ser mayor de 18 años"),
  phone: z.string().min(7, "Teléfono inválido").regex(PhoneRegex, "Solo números"),
}).superRefine(({ confirmPassword, password, confirmEmail, email }, ctx) => {
  // 🛡️ Validación centralizada de coincidencias
  if (confirmPassword !== password) {
    ctx.addIssue({ code: "custom", message: "Las contraseñas no coinciden", path: ["confirmPassword"] });
  }
  if (confirmEmail !== email) {
    ctx.addIssue({ code: "custom", message: "Los correos no coinciden", path: ["confirmEmail"] });
  }
});

export type RegisterFormData = z.infer<typeof registerSchema>;