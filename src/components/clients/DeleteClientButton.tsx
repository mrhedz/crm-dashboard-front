"use client";

import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";

type DeleteClientButtonProps = {
  clientId: string;
  onDeleted: () => void;
};

export default function DeleteClientButton({
  clientId,
  onDeleted,
}: DeleteClientButtonProps) {
  const handleDelete = async () => {
    const confirmed = window.confirm("¿Seguro que deseas eliminar este cliente?");
    if (!confirmed) return;

    try {
      await api.delete(`/api/clients/${clientId}`);
      toast.success("Cliente eliminado correctamente");
      onDeleted();
    } catch (error) {
      console.error("Error eliminando cliente:", error);
      toast.error("No se pudo eliminar el cliente");
    }
  };

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      className="rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
    >
      Eliminar
    </Button>
  );
}