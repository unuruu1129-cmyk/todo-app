import TodoApp from "@/component/TodoApp";

const Tasks = async () => {
  const api = process.env.API_URL;
  if (!api) throw new Error("API_URL is not set.");
  const response = await fetch(`${api}/tasks`, {
    cache: "no-store",
  });
  const { tasks } = await response.json();
  return <TodoApp tasks={tasks} />;
};

export default Tasks;
