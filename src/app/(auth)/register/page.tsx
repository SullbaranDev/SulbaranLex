import { RegisterForm } from "@/src/components/forms/RegisterForm/RegisterForm";
import { AuthLayout } from "@/src/components/layout/AuthLayout/AuthLayout";

export default function RegisterPage() {
  return (
       <AuthLayout>
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-extrabold">Bienvenido</h2>
        <p className="text-gray-500">Completa el Formulario de registro</p>
      </div>
      <RegisterForm />

    </AuthLayout>
  );
}
