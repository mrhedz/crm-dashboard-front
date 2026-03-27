"use client";

import { removeToken } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    removeToken();
    router.push("/login");
  };

  const title =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname === "/clients"
      ? "Gestión de clientes"
      : "Panel de Administración";

  const subtitle =
    pathname === "/dashboard"
      ? "Visualiza métricas, actividad y evolución de tus clientes."
      : pathname === "/clients"
      ? "Administra, crea y actualiza clientes en tiempo real."
      : "Administra tu operación comercial desde un solo lugar.";

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="flex min-h-20 items-center justify-between px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-right sm:block">
            <p className="text-xs text-slate-500">Sesión activa</p>
            <p className="text-sm font-medium text-slate-900">Admin</p>
          </div>

          <Button
            variant="outline"
            onClick={handleLogout}
            className="rounded-xl border-slate-300 bg-white hover:bg-slate-50"
          >
            Cerrar sesión
          </Button>
        </div>
      </div>
    </header>
  );
}