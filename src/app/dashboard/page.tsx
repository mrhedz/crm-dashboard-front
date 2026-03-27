"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import { Customer } from "@/types/customer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "@/components/clients/StatusBadge";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { Users, UserPlus, CircleCheckBig } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  Nuevo: "#60a5fa",
  Contactado: "#f59e0b",
  Cerrado: "#34d399",
};

export default function DashboardPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await api.get("/api/clients");
        setCustomers(response.data.data);
      } catch (error) {
        console.error("Error cargando dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const metrics = useMemo(() => {
    const totalClients = customers.length;

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const newThisMonth = customers.filter((client) => {
      const date = new Date(client.created_at);
      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    }).length;

    const activeClients = customers.filter(
      (client) => client.status.toLowerCase() !== "cerrado"
    ).length;

    return {
      totalClients,
      newThisMonth,
      activeClients,
    };
  }, [customers]);

  const latestCustomers = useMemo(() => {
    return [...customers]
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
      .slice(0, 5);
  }, [customers]);

  const statusData = useMemo(() => {
    const counts = customers.reduce<Record<string, number>>((acc, customer) => {
      acc[customer.status] = (acc[customer.status] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [customers]);

  const monthlyData = useMemo(() => {
    const monthMap = new Map<string, number>();

    customers.forEach((customer) => {
      const date = new Date(customer.created_at);
      const key = `${date.getFullYear()}-${date.getMonth()}`;

      monthMap.set(key, (monthMap.get(key) || 0) + 1);
    });

    return [...monthMap.entries()]
      .map(([key, value]) => {
        const [year, monthIndex] = key.split("-");
        const date = new Date(Number(year), Number(monthIndex), 1);

        return {
          label: date.toLocaleDateString("es-MX", {
            month: "short",
            year: "2-digit",
          }),
          total: value,
          sortDate: date.getTime(),
        };
      })
      .sort((a, b) => a.sortDate - b.sortDate)
      .slice(-6);
  }, [customers]);

  const formattedDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const emptyState = (
    <div className="flex h-full items-center justify-center text-slate-400">
      <div className="text-center">
        <p className="text-sm">Sin datos aún</p>
        <p className="text-xs">Agrega clientes para ver estadísticas</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-sm">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-slate-500">
            Visión general del negocio
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Supervisa tu pipeline comercial desde un solo dashboard
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Monitorea clientes, estados y actividad reciente con una interfaz clara,
            moderna y conectada a una API real.
          </p>
        </div>
      </section>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <Card
              key={item}
              className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <CardHeader>
                <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
              </CardHeader>
              <CardContent>
                <div className="h-8 w-20 animate-pulse rounded bg-slate-200" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Total clientes
                </CardTitle>
                <div className="rounded-2xl bg-slate-100 p-2 text-slate-700">
                  <Users size={18} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tracking-tight text-slate-900">
                  {metrics.totalClients}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Clientes registrados en el sistema
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Nuevos este mes
                </CardTitle>
                <div className="rounded-2xl bg-blue-50 p-2 text-blue-600">
                  <UserPlus size={18} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tracking-tight text-slate-900">
                  {metrics.newThisMonth}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Altas registradas en el mes actual
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Clientes activos
                </CardTitle>
                <div className="rounded-2xl bg-emerald-50 p-2 text-emerald-600">
                  <CircleCheckBig size={18} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tracking-tight text-slate-900">
                  {metrics.activeClients}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Clientes con seguimiento abierto
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <Card className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-slate-900">
                  Distribución por status
                </CardTitle>
              </CardHeader>
              <CardContent className="h-[320px]">
                {statusData.length === 0 ? (
                  emptyState
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                      >
                        {statusData.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={STATUS_COLORS[entry.name] || "#94a3b8"}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-slate-900">
                  Clientes creados por mes
                </CardTitle>
              </CardHeader>
              <CardContent className="h-[320px]">
                {monthlyData.length === 0 ? (
                  emptyState
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="label" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="total" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
            <CardHeader>
              <CardTitle className="text-base font-semibold text-slate-900">
                Últimos clientes creados
              </CardTitle>
            </CardHeader>
            <CardContent>
              {latestCustomers.length === 0 ? (
                emptyState
              ) : (
                <div className="space-y-4">
                  {latestCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 md:flex-row md:items-center"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {customer.name}
                        </p>
                        <p className="text-sm text-slate-500">
                          {customer.email}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <StatusBadge status={customer.status} />
                        <span className="text-sm text-slate-500">
                          {formattedDate(customer.created_at)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}