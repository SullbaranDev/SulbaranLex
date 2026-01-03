import { LoginForm } from "@/src/components/forms/LoginForm/LoginForm";
import { AuthLayout } from "@/src/components/layout/AuthLayout/AuthLayout";

export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-extrabold">Bienvenido</h2>
        <p className="text-gray-500">Ingresa tus credenciales</p>
      </div>
      <LoginForm />
    </AuthLayout>
  );
}