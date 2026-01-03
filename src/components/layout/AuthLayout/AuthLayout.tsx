"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import clsx from "clsx";

interface AuthLayoutProps {
  children: React.ReactNode;
  cardColor?: string;
  textColor?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  cardColor = "bg-white",
  textColor = "text-gray-800",
}) => {
  const router = useRouter();
  const pathname = usePathname();
  
  // Determinamos el modo basándonos en la URL actual
  const isLogin = pathname.includes("login");
  const maxWidth = isLogin ? "max-w-md" : "max-w-lg";

  const handleToggle = () => {
    router.push(isLogin ? "/register" : "/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className={clsx("w-full transition-all duration-500 ease-in-out", maxWidth)}>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname} // Re-anima cada vez que la ruta cambia
            initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className={clsx("p-8 rounded-2xl shadow-2xl", cardColor, textColor)}>
              {children}

              <div className="text-center mt-6 pt-6 border-t border-gray-100 text-sm text-gray-600">
                {isLogin ? (
                  <>
                    ¿No tienes cuenta?{" "}
                    <button
                      onClick={handleToggle}
                      className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
                    >
                      Crea una cuenta gratis
                    </button>
                  </>
                ) : (
                  <>
                    ¿Ya eres miembro?{" "}
                    <button
                      onClick={handleToggle}
                      className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
                    >
                      Inicia sesión aquí
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};