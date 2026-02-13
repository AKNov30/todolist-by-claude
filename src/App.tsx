import { useEffect } from "react";
import { useTaskStore } from "./store/taskStore";
import TaskInput from "./components/TaskInput/TaskInput";
import TaskList from "./components/TaskList/TaskList";
import Header from "./components/Header/Header";
import FilterBar from "./components/FilterBar/FilterBar";
import Footer from "./components/Footer/Footer";

export default function App() {
  const loadFromStorage = useTaskStore((s) => s.loadFromStorage);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="mx-auto max-w-2xl px-4 py-8">
        <Header />
        <TaskInput />
        <FilterBar />
        <TaskList />
        <Footer />
      </main>
    </div>
  );
}
