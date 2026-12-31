"use server";

import { revalidatePath } from "next/cache";

const api = process.env.API_URL;

if (!api) throw new Error("API_URL is not set.");

export const createTask = async (title: string) => {
  const response = await fetch(`${api}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) throw new Error("Could not create task.");

  revalidatePath("/");

  return true;
};

export const updateTask = async (id: string, completed: boolean) => {
  const response = await fetch(`${api}/tasks/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ completed }),
  });

  if (!response.ok) throw new Error("Could not update task.");

  revalidatePath("/");
};

export const deleteTask = async (id: string) => {
  const response = await fetch(`${api}/tasks/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Could not delete task.");

  revalidatePath("/");
};
