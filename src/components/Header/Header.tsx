import { useTaskStore } from "../../store/taskStore";
import Input from "../shared/Input";

export default function Header() {
  const searchQuery = useTaskStore((s) => s.searchQuery);
  const setSearchQuery = useTaskStore((s) => s.setSearchQuery);

  return (
    <header className="mb-6">
      <h1 className="mb-4 text-3xl font-bold text-gray-900">Todo List</h1>
      <Input
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Search tasks"
      />
    </header>
  );
}
