import { z } from "zod";
import { AreaDerecho } from "@prisma/client";

export const casoSchema = z.object({
  titulo: z
    .string()
    .min(5, "El título es demasiado corto (mínimo 5 caracteres)")
    .max(100, "El título es demasiado largo"),

  categoria: z.enum(AreaDerecho, {
    message: "Debes seleccionar un área legal válida"
  }),
  
  descripcion: z
    .string()
    .min(20, "Por favor, explica tu caso con más detalle (mínimo 20 caracteres)")
    .max(2000, "La descripción excede el límite permitido"),
});

export type CasoFormData = z.infer<typeof casoSchema>;