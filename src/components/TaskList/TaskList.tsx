import { useShallow } from "zustand/react/shallow";
import { useTaskStore, selectFilteredTasks } from "../../store/taskStore";
import TaskItem from "../TaskItem/TaskItem";

export default function TaskList() {
  const filteredTasks = useTaskStore(useShallow(selectFilteredTasks));

  if (filteredTasks.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">No tasks yet. Add one above!</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2" aria-label="Task list">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
