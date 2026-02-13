import { useState, type KeyboardEvent } from "react";
import { useTaskStore } from "../../store/taskStore";
import Input from "../shared/Input";
import { MAX_TITLE_LENGTH } from "../../utils/constants";

export default function TaskInput() {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const addTask = useTaskStore((s) => s.addTask);

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      setError("Title is required");
      return;
    }

    const result = addTask({ title: trimmed });
    if (result) {
      setTitle("");
      setError("");
    } else {
      setError("Failed to add task");
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="mb-6">
      <Input
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError("");
        }}
        onKeyDown={handleKeyDown}
        maxLength={MAX_TITLE_LENGTH}
        error={error}
        aria-label="New task title"
      />
    </div>
  );
}
