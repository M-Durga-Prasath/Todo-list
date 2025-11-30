import { useEffect, useRef, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [input, setinput] = useState("");
  const [filter, setFilter] = useState("All");
  const [data, setdata] = useState([]);
  const [Task, setTask] = useState({
    taskid: "",
    task: "",
    completed: false,
  });

  const addTask = (dask) => {
    const old = JSON.parse(localStorage.getItem("tasks")) || [];
    const arr = Array.isArray(old) ? old : [];
    localStorage.setItem("tasks", JSON.stringify([...arr, Task]));
    fetchtasks();
    setinput("");
  };

  const deleteTask = (id) => {
    const u = data.filter((task) => task.taskid != id);
    localStorage.setItem("tasks", JSON.stringify(u));
    fetchtasks();
  };

  const finishtask = (id) => {
    // console.log(id);
    const d = data.map((task) =>
      task.taskid === id ? { ...task, completed: !task.completed } : task
    );
    localStorage.setItem("tasks", JSON.stringify(d));
    fetchtasks();
  };

  const fetchtasks = () => {
    const res = JSON.parse(localStorage.getItem("tasks")) || [];
    const safe = Array.isArray(res) ? res : [];
    setCount(safe.length);
    setdata(safe);
  };

  const filters = (filter) => {
    const all = JSON.parse(localStorage.getItem("tasks")) || [];

    if (filter === "Completed") {
      const temp = all.filter((task) => task.completed === true);
      setdata(temp);
      setCount(temp.length);
      setFilter("Completed");
    } else if (filter === "Active") {
      const temp = all.filter((task) => task.completed === false);
      setdata(temp);
      setCount(temp.length);
      setFilter("Active");
    } else {
      setdata(all);
      setCount(all.length);
      setFilter("All");
    }
  };

  useEffect(() => {
    fetchtasks();
  }, []);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f]">
        <div className="w-full max-w-md bg-[#1a1a1a] rounded-2xl shadow-xl px-6 py-5 border border-[#2a2a2a]">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Todo List
            </h1>
            <span className="text-xs px-2 py-1 rounded-full bg-[#333] text-amber-400">
              {count} tasks
            </span>
          </div>

          {/* Input row */}
          <div className="flex gap-2 mb-4">
            <input
              className="flex-1 bg-[#2b2b2b] text-white placeholder:text-gray-400 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500"
              type="text"
              value={input}
              placeholder="Add a new task..."
              onChange={(e) => {
                setinput(e.target.value);
                setTask({
                  taskid: crypto.randomUUID(),
                  task: e.target.value,
                  completed: false,
                });
              }}
            />
            <button
              className="px-4 py-2 rounded-lg bg-amber-500 text-black text-sm font-medium hover:bg-amber-600 active:scale-95 transition"
              onClick={addTask}
            >
              Add
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center justify-between mb-3 text-xs text-gray-400">
            <div className="flex gap-2">
              <button
                className={`px-2 py-1 rounded-full font-medium ${
                  filter === "All"
                    ? "bg-amber-500 text-black"
                    : "hover:bg-[#333] text-gray-400"
                }`}
                onClick={() => filters("All")}
              >
                All
              </button>

              <button
                className={`px-2 py-1 rounded-full font-medium ${
                  filter === "Active"
                    ? "bg-amber-500 text-black"
                    : "hover:bg-[#333] text-gray-400"
                }`}
                onClick={() => filters("Active")}
              >
                Active
              </button>

              <button
                className={`px-2 py-1 rounded-full font-medium ${
                  filter === "Completed"
                    ? "bg-amber-500 text-black"
                    : "hover:bg-[#333] text-gray-400"
                }`}
                onClick={() => filters("Completed")}
              >
                Completed
              </button>
            </div>
          </div>

          {/* Task list */}
          <div className="space-y-2">
            {data.map((items) => (
              <div
                key={items.taskid}
                className={`flex items-center gap-2 bg-[#242424] rounded-lg px-3 py-2 ${
                  items.completed ? "line-through" : ""
                } `}
              >
                <input
                  type="checkbox"
                  defaultChecked={items.completed}
                  className="accent-amber-500"
                  onChange={() => finishtask(items.taskid)}
                />
                <span className="flex-1 text-sm text-gray-200">
                  {items.task}
                </span>
                <button
                  className="text-xs text-gray-500 hover:text-red-500"
                  onClick={() => deleteTask(items.taskid)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
