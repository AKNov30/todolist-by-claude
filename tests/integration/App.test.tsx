import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../../src/App";
import { useTaskStore } from "../../src/store/taskStore";
import { resetTasks } from "../../src/services/taskService";

beforeEach(() => {
  localStorage.clear();
  resetTasks();
  useTaskStore.setState({
    tasks: [],
    filter: "all",
    priorityFilter: "all",
    sortBy: "createdAt",
    searchQuery: "",
  });
});

describe("US1: Create and Complete Tasks", () => {
  it("adds a task when typing title and pressing Enter", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.type(input, "Buy groceries{Enter}");

    expect(screen.getByText("Buy groceries")).toBeInTheDocument();
  });

  it("shows empty state when no tasks exist", () => {
    render(<App />);
    expect(screen.getByText("No tasks yet. Add one above!")).toBeInTheDocument();
  });

  it("toggles task completion via checkbox", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.type(input, "Test task{Enter}");

    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it("shows validation error for empty title", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.click(input);
    await user.keyboard("{Enter}");

    expect(screen.getByText("Title is required")).toBeInTheDocument();
  });

  it("deletes task after confirmation", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.type(input, "Task to delete{Enter}");

    const deleteBtn = screen.getByLabelText('Delete "Task to delete"');
    await user.click(deleteBtn);

    const dialog = screen.getByRole("dialog");
    const confirmBtn = within(dialog).getByText("Delete");
    await user.click(confirmBtn);

    expect(screen.queryByText("Task to delete")).not.toBeInTheDocument();
  });

  it("cancels deletion and keeps task", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.type(input, "Keep this task{Enter}");

    const deleteBtn = screen.getByLabelText('Delete "Keep this task"');
    await user.click(deleteBtn);

    const cancelBtn = screen.getByText("Cancel");
    await user.click(cancelBtn);

    expect(screen.getByText("Keep this task")).toBeInTheDocument();
  });
});

describe("US3: Filters and Search", () => {
  it("filters tasks by status", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.type(input, "Pending task{Enter}");
    await user.type(input, "Another task{Enter}");

    // Complete "Pending task"
    const checkbox = screen.getByLabelText('Mark "Pending task" as completed');
    await user.click(checkbox);

    // Filter to pending only
    await user.click(screen.getByText("Pending", { selector: "[role=tab]" }));
    expect(screen.queryByText("Pending task")).not.toBeInTheDocument();
    expect(screen.getByText("Another task")).toBeInTheDocument();
  });

  it("searches tasks by title", async () => {
    const user = userEvent.setup();
    render(<App />);

    const taskInput = screen.getByPlaceholderText("What needs to be done?");
    await user.type(taskInput, "Buy groceries{Enter}");
    await user.type(taskInput, "Clean house{Enter}");

    const searchInput = screen.getByPlaceholderText("Search tasks...");
    await user.type(searchInput, "groceries");

    expect(screen.getByText("Buy groceries")).toBeInTheDocument();
    expect(screen.queryByText("Clean house")).not.toBeInTheDocument();
  });
});

describe("US4: Bulk Actions", () => {
  it("marks all tasks complete", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.type(input, "Task 1{Enter}");
    await user.type(input, "Task 2{Enter}");

    await user.click(screen.getByText("Mark all complete"));

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes.every((cb) => (cb as HTMLInputElement).checked)).toBe(true);
  });

  it("clears completed tasks", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("What needs to be done?");
    await user.type(input, "Done task{Enter}");
    await user.type(input, "Open task{Enter}");

    // Complete "Done task"
    const checkbox = screen.getByLabelText('Mark "Done task" as completed');
    await user.click(checkbox);

    await user.click(screen.getByText("Clear completed"));

    expect(screen.queryByText("Done task")).not.toBeInTheDocument();
    expect(screen.getByText("Open task")).toBeInTheDocument();
  });
});
