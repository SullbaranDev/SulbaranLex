import { useEffect } from "react";
import { useForm, Controller, FormProvider } from "react-hook-form";
import { Checkbox } from "../../Checkbox/CheckBox";
import { Switch } from "../../Switch/Switch";

export type SettingsFormData = {
  acceptTerms: boolean;
  notifications: boolean;
  darkMode: boolean;
};

export function SettingsForm() {
  const methods = useForm<SettingsFormData>({
    defaultValues: {
      acceptTerms: false,
      notifications: true,
      darkMode: false,
    },
    mode: "onChange",
  });

  const { handleSubmit, control, watch, setValue, formState: { errors } } = methods;

  // Dependencia: darkMode solo activo si acceptTerms es true
  const watchAcceptTerms = watch("acceptTerms");

  useEffect(() => {
    if (!watchAcceptTerms) {
      setValue("darkMode", false); // desactiva darkMode si no acepta términos
    }
  }, [watchAcceptTerms, setValue]);

  const onSubmit = (data: SettingsFormData) => {
    console.log("Formulario enviado:", data);
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg"
      >
        <h2 className="text-xl font-semibold text-gray-700">Configuración de usuario</h2>

        {/* Checkbox para Aceptar términos */}
        <Controller
          name="acceptTerms"
          control={control}
          rules={{ required: "Debes aceptar los términos" }}
          render={({ field }) => (
            <Checkbox
              {...field}
              label="Aceptar términos y condiciones"
              checked={field.value}
              onChange={() => field.onChange(!field.value)}
              onBlur={field.onBlur}
              error={errors.acceptTerms?.message}
            />
          )}
        />

        {/* Switch para Notificaciones */}
        <Controller
          name="notifications"
          control={control}
          render={({ field }) => (
            <Switch
              {...field}
              label="Activar notificaciones"
              helperText="Recibirás alertas y novedades"
              checked={field.value}
              onChange={() => field.onChange(!field.value)}
              onBlur={field.onBlur}
            />
          )}
        />

        {/* Switch para Modo oscuro */}
        <Controller
          name="darkMode"
          control={control}
          render={({ field }) => (
            <Switch
              {...field}
              label="Modo oscuro"
              helperText="Activa el modo oscuro en la interfaz"
              checked={field.value}
              onChange={() => field.onChange(!field.value)}
              onBlur={field.onBlur}
              disabled={!watchAcceptTerms} // Solo activo si acepta términos
            />
          )}
        />

        <button
          type="submit"
          className="mt-4 px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
        >
          Guardar configuración
        </button>
      </form>
    </FormProvider>
  );
}