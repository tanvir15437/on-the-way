import {
  CircleDot,
  UserCheck,
  ShieldCheck,
  Wrench,
  Hourglass,
  CircleCheck,
  CircleX,
  Scale,
  Gavel,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type Tone = "neutral" | "info" | "primary" | "warning" | "success" | "danger"

const toneClass: Record<Tone, string> = {
  neutral: "bg-neutral-soft text-neutral",
  info: "bg-info-soft text-info",
  primary: "bg-primary-soft text-primary",
  warning: "bg-warning-soft text-warning",
  success: "bg-success-soft text-success",
  danger: "bg-danger-soft text-danger",
}

// One vocabulary everywhere (brief, part 9). Colour never stands alone: icon + text too.
export const taskStatus = {
  open: { tone: "neutral", icon: CircleDot },
  assigned: { tone: "info", icon: UserCheck },
  funded: { tone: "primary", icon: ShieldCheck },
  in_progress: { tone: "info", icon: Wrench },
  awaiting_confirmation: { tone: "warning", icon: Hourglass },
  completed: { tone: "success", icon: CircleCheck },
  cancelled: { tone: "neutral", icon: CircleX },
  disputed: { tone: "danger", icon: Scale },
  resolved: { tone: "success", icon: Gavel },
} satisfies Record<string, { tone: Tone; icon: LucideIcon }>

export type TaskStatus = keyof typeof taskStatus

export function StatusBadge({
  tone,
  icon: Icon,
  label,
  className,
}: {
  tone: Tone
  icon: LucideIcon
  label: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-14 font-medium",
        toneClass[tone],
        className,
      )}
    >
      <Icon aria-hidden className="size-4 shrink-0" />
      {label}
    </span>
  )
}

export function TaskStatusBadge({ status, label }: { status: TaskStatus; label: string }) {
  const { tone, icon } = taskStatus[status]
  return <StatusBadge tone={tone} icon={icon} label={label} />
}
