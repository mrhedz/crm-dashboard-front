"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import api from "@/lib/api";
import { saveToken } from "@/lib/auth";
import { loginSchema, type LoginSchema } from "@/lib/validations";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginSchema) => {
    try {
      setLoading(true);
      setError("");

      const response = await api.post("/api/auth/login", data);
      const token = response.data?.token;

      if (!token) {
        throw new Error("No se recibió token");
      }

      saveToken(token);
      router.push("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      setError("Credenciales inválidas o error de conexión con la API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.15),_transparent_28%)]" />

      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-slate-800 bg-slate-900/80 shadow-2xl backdrop-blur lg:grid-cols-2">
        <section className="hidden flex-col justify-between border-r border-slate-800 bg-slate-950/60 p-10 lg:flex">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-900 shadow-md">
              <Sparkles size={20} />
            </div>

            <div className="mt-8 max-w-md">
              <p className="text-sm font-medium text-sky-400">
                CRM Dashboard
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">
                Gestiona clientes, métricas y seguimiento comercial en tiempo real
              </h1>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                Panel administrativo conectado a una API real con autenticación JWT,
                visualización de métricas y operaciones CRUD completas.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-sm font-medium text-white">
                API real conectada
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Integración full stack con backend desplegado y persistencia real.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-sm font-medium text-white">Flujo SaaS moderno</p>
              <p className="mt-1 text-sm text-slate-400">
                Dashboard, métricas, tabla de clientes y autenticación segura.
              </p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10">
          <Card className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/60 shadow-none">
            <CardContent className="p-8">
              <div className="mb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-900">
                  <LockKeyhole size={20} />
                </div>

                <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white">
                  Bienvenido de nuevo
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Inicia sesión para acceder al panel administrativo.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-slate-300"
                  >
                    Correo
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@test.com"
                    {...register("email")}
                    className="h-11 rounded-xl border-slate-700 bg-slate-950/80 text-white placeholder:text-slate-500"
                  />
                  {errors.email && (
                    <p className="text-sm text-red-400">{errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-300"
                  >
                    Contraseña
                  </label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="123456"
                    {...register("password")}
                    className="h-11 rounded-xl border-slate-700 bg-slate-950/80 text-white placeholder:text-slate-500"
                  />
                  {errors.password && (
                    <p className="text-sm text-red-400">{errors.password.message}</p>
                  )}
                </div>

                {error && (
                  <p className="rounded-xl bg-red-500/10 px-3 py-2 text-sm text-red-300">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  className="h-11 w-full rounded-xl bg-white text-slate-900 hover:bg-slate-100"
                  disabled={loading}
                >
                  {loading ? "Ingresando..." : "Entrar al dashboard"}
                </Button>
              </form>

              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Demo access
                </p>
                <p className="mt-2 text-sm text-slate-300">admin@test.com</p>
                <p className="text-sm text-slate-300">123456</p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}