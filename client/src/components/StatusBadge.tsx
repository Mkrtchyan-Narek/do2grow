import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

type Status = "pending" | "verified" | "rejected" | "open" | "closed";

export function StatusBadge({ status }: { status: string }) {
  const styles = {
    pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
    verified: "bg-green-50 text-green-700 border-green-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
    open: "bg-blue-50 text-blue-700 border-blue-200",
    closed: "bg-gray-50 text-gray-700 border-gray-200",
  };

  const icons = {
    pending: Clock,
    verified: CheckCircle2,
    rejected: XCircle,
    open: CheckCircle2,
    closed: XCircle,
  };

  // Safe cast for status key
  const safeStatus = status as Status;
  const Icon = icons[safeStatus] || Clock;

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border",
      styles[safeStatus] || "bg-gray-100 text-gray-800 border-gray-200"
    )}>
      <Icon className="w-3.5 h-3.5" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
