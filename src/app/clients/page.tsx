"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Customer } from "@/types/customer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CreateClientDialog from "@/components/clients/CreateClientDialog";
import EditClientDialog from "@/components/clients/EditClientDialog";
import DeleteClientButton from "@/components/clients/DeleteClientButton";
import StatusBadge from "@/components/clients/StatusBadge";

export default function ClientsPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams();

      if (search.trim()) {
        params.append("search", search.trim());
      }

      if (statusFilter) {
        params.append("status", statusFilter);
      }

      const queryString = params.toString();
      const endpoint = queryString
        ? `/api/clients?${queryString}`
        : "/api/clients";

      const response = await api.get(endpoint);
      setCustomers(response.data.data);
    } catch (error) {
      console.error("Error al cargar clientes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchCustomers();
    }, 350);

    return () => clearTimeout(timeout);
  }, [search, statusFilter]);

  const formattedDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
  };

  const emptyState = (
    <TableRow>
      <TableCell colSpan={5} className="py-12">
        <div className="flex items-center justify-center text-slate-400">
          <div className="text-center">
            <p className="text-sm">Sin resultados</p>
            <p className="text-xs">Prueba con otros filtros o limpia la búsqueda</p>
          </div>
        </div>
      </TableCell>
    </TableRow>
  );

  const loadingRows = Array.from({ length: 5 }, (_, index) => (
    <TableRow key={index}>
      <TableCell>
        <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
      </TableCell>
      <TableCell>
        <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
      </TableCell>
      <TableCell>
        <div className="h-6 w-20 animate-pulse rounded bg-slate-200" />
      </TableCell>
      <TableCell>
        <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
      </TableCell>
      <TableCell>
        <div className="ml-auto flex justify-end gap-2">
          <div className="h-9 w-16 animate-pulse rounded-xl bg-slate-200" />
          <div className="h-9 w-20 animate-pulse rounded-xl bg-slate-200" />
        </div>
      </TableCell>
    </TableRow>
  ));

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-slate-500">
              Gestión comercial
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Administra tus clientes en un solo lugar
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Consulta el estado de cada cliente, actualiza información y mantén
              tu pipeline comercial organizado en tiempo real.
            </p>
          </div>

          <CreateClientDialog onClientCreated={fetchCustomers} />
        </div>
      </section>

      <Card className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <CardTitle className="text-base font-semibold text-slate-900">
                Listado de clientes
              </CardTitle>
              <p className="mt-1 text-sm text-slate-500">
                {loading ? "Consultando clientes..." : `${customers.length} resultado(s)`}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                placeholder="Buscar por nombre o email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 w-full rounded-xl border-slate-200 sm:w-[260px]"
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none sm:w-[180px]"
              >
                <option value="">Todos los status</option>
                <option value="Nuevo">Nuevo</option>
                <option value="Contactado">Contactado</option>
                <option value="Cerrado">Cerrado</option>
              </select>

              <Button
                variant="outline"
                onClick={clearFilters}
                className="h-11 rounded-xl"
              >
                Limpiar
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 hover:bg-transparent">
                  <TableHead className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Nombre
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Email
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Status
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Creado
                  </TableHead>
                  <TableHead className="text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Acciones
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {loading
                  ? loadingRows
                  : customers.length > 0
                  ? customers.map((customer) => (
                      <TableRow
                        key={customer.id}
                        className="border-slate-100 transition hover:bg-slate-50/70"
                      >
                        <TableCell className="py-4">
                          <div>
                            <p className="font-medium text-slate-900">
                              {customer.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              ID: {customer.id}
                            </p>
                          </div>
                        </TableCell>

                        <TableCell className="py-4 text-slate-600">
                          {customer.email}
                        </TableCell>

                        <TableCell className="py-4">
                          <StatusBadge status={customer.status} />
                        </TableCell>

                        <TableCell className="py-4 text-slate-600">
                          {formattedDate(customer.created_at)}
                        </TableCell>

                        <TableCell className="py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <EditClientDialog
                              client={customer}
                              onClientUpdated={fetchCustomers}
                            />
                            <DeleteClientButton
                              clientId={customer.id}
                              onDeleted={fetchCustomers}
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  : emptyState}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}