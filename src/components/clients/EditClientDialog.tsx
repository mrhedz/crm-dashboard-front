"use client";

import { useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Customer } from "@/types/customer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type EditClientDialogProps = {
  client: Customer;
  onClientUpdated: () => void;
};

export default function EditClientDialog({
  client,
  onClientUpdated,
}: EditClientDialogProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: client.name,
    email: client.email,
    status: client.status,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field: "name" | "email" | "status", value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      await api.put(`/api/clients/${client.id}`, form);

      setOpen(false);
      toast.success("Cliente actualizado correctamente");
      onClientUpdated();
    } catch (err) {
      console.error("Error actualizando cliente:", err);
      setError("No se pudo actualizar el cliente.");
      toast.error("No se pudo actualizar el cliente");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (value) {
          setForm({
            name: client.name,
            email: client.email,
            status: client.status,
          });
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="rounded-xl border-slate-300">
          Editar
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md rounded-3xl border border-slate-200 bg-white p-0 shadow-xl">
        <DialogHeader className="border-b border-slate-100 px-6 py-5">
          <DialogTitle className="text-lg font-semibold text-slate-900">
            Editar cliente
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Actualiza la información del cliente seleccionado.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 px-6 py-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Nombre</label>
            <Input
              placeholder="Empresa Uno"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="h-11 rounded-xl border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Email</label>
            <Input
              placeholder="contacto@empresa.com"
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="h-11 rounded-xl border-slate-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select
              value={form.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none ring-0"
            >
              <option value="Nuevo">Nuevo</option>
              <option value="Contactado">Contactado</option>
              <option value="Cerrado">Cerrado</option>
            </select>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="rounded-xl"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            >
              {loading ? "Guardando..." : "Actualizar cliente"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}