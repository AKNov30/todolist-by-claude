import type { TaskPriority } from "../../types/task";
import { PRIORITY_COLORS } from "../../utils/constants";

interface BadgeProps {
  priority: TaskPriority;
}

export default function Badge({ priority }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_COLORS[priority]}`}
    >
      {priority}
    </span>
  );
}
