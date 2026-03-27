import { Badge } from "@/components/ui/badge";

type StatusBadgeProps = {
  status: string;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const normalized = status.toLowerCase();

  if (normalized === "nuevo") {
    return (
      <Badge className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 hover:bg-blue-50">
        {status}
      </Badge>
    );
  }

  if (normalized === "contactado") {
    return (
      <Badge className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50">
        {status}
      </Badge>
    );
  }

  if (normalized === "cerrado") {
    return (
      <Badge className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50">
        {status}
      </Badge>
    );
  }

  return (
    <Badge className="rounded-full px-3 py-1 text-xs font-medium">
      {status}
    </Badge>
  );
}