import { useState } from "react";
import type { Task, UpdateTaskInput } from "../../types/task";
import { useTaskStore } from "../../store/taskStore";
import Button from "../shared/Button";
import Badge from "../shared/Badge";
import Modal from "../shared/Modal";
import { isOverdue, formatDate } from "../../utils/dateUtils";
import { MAX_TITLE_LENGTH, MAX_DESCRIPTION_LENGTH } from "../../utils/constants";

interface TaskItemProps {
  task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const deleteTaskAction = useTaskStore((s) => s.deleteTask);
  const updateTaskAction = useTaskStore((s) => s.updateTask);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editDueDate, setEditDueDate] = useState(task.dueDate ?? "");

  const handleSave = () => {
    const input: UpdateTaskInput = {
      title: editTitle,
      description: editDescription,
      priority: editPriority,
      dueDate: editDueDate || null,
    };
    const result = updateTaskAction(task.id, input);
    if (result) {
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate ?? "");
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <div className="space-y-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            maxLength={MAX_TITLE_LENGTH}
            className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
            aria-label="Edit task title"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            maxLength={MAX_DESCRIPTION_LENGTH}
            placeholder="Add a description..."
            className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
            rows={2}
            aria-label="Edit task description"
          />
          <div className="flex flex-wrap gap-3">
            <select
              value={editPriority}
              onChange={(e) =>
                setEditPriority(
                  e.target.value as "low" | "medium" | "high",
                )
              }
              className="rounded border border-gray-300 px-2 py-1 text-sm"
              aria-label="Edit priority"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="rounded border border-gray-300 px-2 py-1 text-sm"
              aria-label="Edit due date"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="primary" onClick={handleSave}>
              Save
            </Button>
            <Button variant="ghost" onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className="group flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 transition-all hover:shadow-sm">
      <input
        type="checkbox"
        checked={task.status === "completed"}
        onChange={() => toggleTask(task.id)}
        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        aria-label={`Mark "${task.title}" as ${task.status === "completed" ? "pending" : "completed"}`}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span
            className={`text-sm font-medium ${task.status === "completed" ? "text-gray-400 line-through" : "text-gray-900"}`}
          >
            {task.title}
          </span>
          <Badge priority={task.priority} />
        </div>
        {task.description && (
          <p className="mt-1 text-xs text-gray-500">{task.description}</p>
        )}
        {task.dueDate && (
          <p
            className={`mt-1 text-xs ${isOverdue(task.dueDate) && task.status !== "completed" ? "font-semibold text-red-600" : "text-gray-400"}`}
          >
            Due: {formatDate(task.dueDate)}
          </p>
        )}
      </div>
      <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
        <Button
          variant="ghost"
          onClick={() => setIsEditing(true)}
          aria-label={`Edit "${task.title}"`}
        >
          Edit
        </Button>
        <Button
          variant="ghost"
          onClick={() => setShowDeleteModal(true)}
          aria-label={`Delete "${task.title}"`}
        >
          Delete
        </Button>
      </div>
      {showDeleteModal && (
        <Modal
          title="Delete Task"
          message={`Are you sure you want to delete "${task.title}"?`}
          confirmLabel="Delete"
          cancelLabel="Cancel"
          onConfirm={() => {
            deleteTaskAction(task.id);
            setShowDeleteModal(false);
          }}
          onCancel={() => setShowDeleteModal(false)}
        />
      )}
    </li>
  );
}
