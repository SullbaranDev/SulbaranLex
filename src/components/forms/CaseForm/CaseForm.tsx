import React from "react";
import { useForm } from "react-hook-form";
import { Button } from "../../ui/Buttons/Button/Button";
import { CardCRMLegal } from "../../ui/Cards/CardCRMLegal";

import type { CaseFormValues } from "./caseForm.types";

interface CaseFormProps {
  defaultValues?: CaseFormValues;
  onSubmit: (values: CaseFormValues) => void;
}

export const CaseForm: React.FC<CaseFormProps> = ({
  defaultValues,
  onSubmit,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CaseFormValues>({
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <CardCRMLegal>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Título</label>
            <input
              {...register("titulo", { required: true })}
              className="w-full mt-1 input"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Cliente</label>
            <input
              {...register("cliente", { required: true })}
              className="w-full mt-1 input"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Abogado</label>
            <input
              {...register("abogado", { required: true })}
              className="w-full mt-1 input"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Estado</label>
            <select {...register("estado")} className="w-full mt-1 input">
              <option value="ABIERTO">Abierto</option>
              <option value="EN_PROCESO">En proceso</option>
              <option value="CERRADO">Cerrado</option>
            </select>
          </div>
        </div>
      </CardCRMLegal>

      <div className="flex justify-end gap-2">
        <Button type="submit" variant="primary">
          Guardar
        </Button>
      </div>
    </form>
  );
};