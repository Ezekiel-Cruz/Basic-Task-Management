import { useState } from "react";
import { HiPlus, HiCheck, HiClock, HiTrash, HiPencil } from "react-icons/hi";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { initialTasks, generateTaskId } from "../data/taskData";

export default function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const addTask = (newTask) => {
    const task = {
      id: generateTaskId(),
      ...newTask,
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    };
    setTasks([...tasks, task]);
    setShowTaskForm(false);
  };

  const updateTask = (updatedTask) => {
    setTasks(
      tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    setEditingTask(null);
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const toggleTaskStatus = (taskId, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "completed").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    pending: tasks.filter((t) => t.status === "pending").length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content">Dashboard</h1>
          <p className="text-base-content/70">Manage your tasks efficiently</p>
        </div>
        <button
          onClick={() => setShowTaskForm(true)}
          className="btn btn-primary gap-2"
        >
          <HiPlus className="w-5 h-5" />
          New Task
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat bg-base-200 rounded-xl">
          <div className="stat-figure text-primary">
            <HiClock className="w-8 h-8" />
          </div>
          <div className="stat-title">Total Tasks</div>
          <div className="stat-value text-primary">{stats.total}</div>
        </div>

        <div className="stat bg-base-200 rounded-xl">
          <div className="stat-figure text-success">
            <HiCheck className="w-8 h-8" />
          </div>
          <div className="stat-title">Completed</div>
          <div className="stat-value text-success">{stats.completed}</div>
        </div>

        <div className="stat bg-base-200 rounded-xl">
          <div className="stat-figure text-warning">
            <HiClock className="w-8 h-8" />
          </div>
          <div className="stat-title">In Progress</div>
          <div className="stat-value text-warning">{stats.inProgress}</div>
        </div>

        <div className="stat bg-base-200 rounded-xl">
          <div className="stat-figure text-info">
            <HiClock className="w-8 h-8" />
          </div>
          <div className="stat-title">Pending</div>
          <div className="stat-value text-info">{stats.pending}</div>
        </div>
      </div>

      {/* Task List */}
      <TaskList
        tasks={tasks}
        onToggleStatus={toggleTaskStatus}
        onEditTask={setEditingTask}
        onDeleteTask={deleteTask}
      />

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm onSubmit={addTask} onCancel={() => setShowTaskForm(false)} />
      )}

      {/* Edit Task Modal */}
      {editingTask && (
        <TaskForm
          task={editingTask}
          onSubmit={updateTask}
          onCancel={() => setEditingTask(null)}
          isEditing={true}
        />
      )}
    </div>
  );
}
