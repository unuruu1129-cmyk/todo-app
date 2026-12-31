"use client";
import { Task } from "@/types";
import { useState } from "react";
import { createTask, updateTask, deleteTask } from "@/app/actions";
import { TaskHeader, TaskList, TaskForm, TaskFilters, TaskItem } from "@/component";

export const TodoApp = ({ tasks }: { tasks: Task[] }) => {
  const [filter, setFilter] = useState("All");

  const visibleTasks = tasks.filter((task) => filter === "All" || (filter === "Active" ? !task.completed : task.completed));

  const handleCreate = async (title: string) => {
    await createTask(title);
    setFilter("All");
    return true;
  };
  const handleToggle = async (id: string) => {
    const task = tasks.find((task) => task.id === id);

    if (!task) return;

    await updateTask(task.id, !task.completed);
  };
  const handleFilter = (filterValue: string) => {
    setFilter(filterValue);
  };
  const handleDelete = async (id: string) => {
    await deleteTask(id);
  };

  return (
    <main className="min-h-screen px-4 py-8 sm:px-8 sm:py-20 bg-[#EAF0EB]">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-white/80 bg-white ">
        <TaskHeader />
        <TaskForm onCreateTask={handleCreate} />
        <TaskItem />
        <TaskFilters tasks={visibleTasks} filter={filter} onFilter={handleFilter} />
        <TaskList tasks={visibleTasks} hasTasks={tasks.length > 0} onToggle={handleToggle} onDelete={handleDelete} />
      </div>
    </main>
  );
};

export default TodoApp;
