import { useState } from "react";
import Card from "./Card";

interface Task {
  id: string;
  title: string;
  checked: boolean;
}

export default function TaskList() {
  const [filter, setFilter] = useState<string>("");
  const [newTask, setNewTask] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([
    { id: crypto.randomUUID(), title: "Estudar React", checked: false },
    { id: crypto.randomUUID(), title: "Fazer exercícios", checked: true },
    { id: crypto.randomUUID(), title: "Ler um livro", checked: false },
  ]);

  const handleAddTask = () => {
    if (newTask.trim() === "") return;

    const newItem: Task = {
      id: crypto.randomUUID(),
      title: newTask,
      checked: false,
    };

    setTasks((prev) => [...prev, newItem]);
    setNewTask("");
  };

  const handleCheck = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, checked: !task.checked } : task
      )
    );
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pendentes") return !task.checked;
    if (filter === "concluidas") return task.checked;
    return true;
  });

  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <section className="w-[600px] min-h-[600px] flex items-center gap-4 p-4 flex-col bg-zinc-500 border rounded">
        <div className="flex flex-col gap-3 text-center">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Lista de Tarefas
          </h1>
          <p className="text-lg">
            Organize suas tarefas de forma simples e eficiente
          </p>
        </div>
        <div className="w-full flex items-center justify-center gap-2">
          <input
            className="flex bg-zinc-400 h-10 w-3/4 rounded-md border border-input bg-background px-3 py-2"
            type="text"
            value={newTask}
            placeholder="Adicione uma nova tarefa"
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
          />
          <button
            onClick={handleAddTask}
            className="w-10 h-10 border cursor-pointer flex justify-center rounded bg-zinc-400"
          >
            <span className="flex h-full items-start text-3xl">+</span>
          </button>
        </div>

        <select
          className="bg-zinc-400 py-2 px-2 rounded border"
          name="categoria"
          id="categoria"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">Todas</option>
          <option value="pendentes">Pendentes</option>
          <option value="concluidas">Concluidas</option>
        </select>

        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-20 gap-2 text-center text-lg">
            <p>Nenhuma tarefa ainda.</p>
            <p>Que tal adicionar sua primeira tarefa?</p>
          </div>
        )}
        <ul className="w-full flex flex-col gap-4 items-center justify-center">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="w-full flex flex-col gap-2 items-center justify-center"
            >
              <Card
                key={task.id}
                title={task.title}
                checked={task.checked}
                onCheck={() => handleCheck(task.id)}
                onDelete={() => handleDelete(task.id)}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
