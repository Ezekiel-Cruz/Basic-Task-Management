import { useState } from "react";
import { HiPencil, HiTrash, HiCheck, HiClock, HiPlay } from "react-icons/hi";
import { formatDate, isTaskOverdue } from "../data/taskData";

export default function TaskList({
  tasks,
  onToggleStatus,
  onEditTask,
  onDeleteTask,
}) {
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("dueDate");
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "dueDate") {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (sortBy === "priority") {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  // Pagination logic
  const totalPages = Math.ceil(sortedTasks.length / tasksPerPage);
  const startIndex = (currentPage - 1) * tasksPerPage;
  const endIndex = startIndex + tasksPerPage;
  const paginatedTasks = sortedTasks.slice(startIndex, endIndex);

  // Reset to first page when filter changes
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setCurrentPage(1);
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    setCurrentPage(1);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-error";
      case "medium":
        return "text-warning";
      case "low":
        return "text-success";
      default:
        return "text-base-content";
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return "🔴";
      case "medium":
        return "🟡";
      case "low":
        return "🟢";
      default:
        return "⚪";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <HiCheck className="w-5 h-5 text-success" />;
      case "in-progress":
        return <HiPlay className="w-5 h-5 text-warning" />;
      case "pending":
        return <HiClock className="w-5 h-5 text-info" />;
      default:
        return <HiClock className="w-5 h-5" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return "badge-success";
      case "in-progress":
        return "badge-warning";
      case "pending":
        return "badge-info";
      default:
        return "badge-ghost";
    }
  };

  // Helper functions now imported from taskData.js

  return (
    <div className="space-y-4">
      {/* Filters and Sort */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleFilterChange("all")}
            className={`btn btn-sm ${
              filter === "all" ? "btn-primary" : "btn-ghost"
            }`}
          >
            All ({tasks.length})
          </button>
          <button
            onClick={() => handleFilterChange("pending")}
            className={`btn btn-sm ${
              filter === "pending" ? "btn-info" : "btn-ghost"
            }`}
          >
            Pending ({tasks.filter((t) => t.status === "pending").length})
          </button>
          <button
            onClick={() => handleFilterChange("in-progress")}
            className={`btn btn-sm ${
              filter === "in-progress" ? "btn-warning" : "btn-ghost"
            }`}
          >
            In Progress (
            {tasks.filter((t) => t.status === "in-progress").length})
          </button>
          <button
            onClick={() => handleFilterChange("completed")}
            className={`btn btn-sm ${
              filter === "completed" ? "btn-success" : "btn-ghost"
            }`}
          >
            Completed ({tasks.filter((t) => t.status === "completed").length})
          </button>
        </div>

        <select
          value={sortBy}
          onChange={(e) => handleSortChange(e.target.value)}
          className="select select-bordered select-sm"
        >
          <option value="dueDate">Sort by Due Date</option>
          <option value="priority">Sort by Priority</option>
          <option value="title">Sort by Title</option>
        </select>
      </div>

      {/* Task Cards */}
      <div className="space-y-3">
        {sortedTasks.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📝</div>
            <p className="text-base-content/70">
              {filter === "all"
                ? "No tasks yet"
                : `No ${filter.replace("-", " ")} tasks`}
            </p>
            <p className="text-sm text-base-content/50">
              {filter === "all"
                ? "Create your first task to get started!"
                : "Try a different filter to see more tasks."}
            </p>
          </div>
        ) : (
          paginatedTasks.map((task) => (
            <div
              key={task.id}
              className={`card bg-base-100 shadow-md hover:shadow-lg transition-shadow ${
                isTaskOverdue(task.dueDate, task.status)
                  ? "border-l-4 border-error"
                  : ""
              }`}
            >
              <div className="card-body p-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(task.status)}
                      <h3
                        className={`font-semibold ${
                          task.status === "completed"
                            ? "line-through opacity-70"
                            : ""
                        }`}
                      >
                        {task.title}
                      </h3>
                      <span
                        className={`badge ${getStatusBadge(
                          task.status
                        )} badge-sm`}
                      >
                        {task.status.replace("-", " ")}
                      </span>
                    </div>

                    <p
                      className={`text-sm text-base-content/70 mb-3 ${
                        task.status === "completed"
                          ? "line-through opacity-50"
                          : ""
                      }`}
                    >
                      {task.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span
                        className={`flex items-center gap-1 ${getPriorityColor(
                          task.priority
                        )}`}
                      >
                        {getPriorityIcon(task.priority)} {task.priority}{" "}
                        priority
                      </span>
                      <span
                        className={`flex items-center gap-1 ${
                          isTaskOverdue(task.dueDate, task.status)
                            ? "text-error font-medium"
                            : "text-base-content/60"
                        }`}
                      >
                        📅 Due {formatDate(task.dueDate)}
                        {isTaskOverdue(task.dueDate, task.status) &&
                          " (Overdue)"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    {/* Status Toggle Buttons */}
                    <div className="flex gap-1">
                      {task.status !== "pending" && (
                        <button
                          onClick={() => onToggleStatus(task.id, "pending")}
                          className="btn btn-ghost btn-xs"
                          title="Mark as Pending"
                        >
                          📋
                        </button>
                      )}
                      {task.status !== "in-progress" && (
                        <button
                          onClick={() => onToggleStatus(task.id, "in-progress")}
                          className="btn btn-ghost btn-xs"
                          title="Mark as In Progress"
                        >
                          ⏳
                        </button>
                      )}
                      {task.status !== "completed" && (
                        <button
                          onClick={() => onToggleStatus(task.id, "completed")}
                          className="btn btn-ghost btn-xs text-success"
                          title="Mark as Completed"
                        >
                          ✅
                        </button>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-1">
                      <button
                        onClick={() => onEditTask(task)}
                        className="btn btn-ghost btn-xs"
                        title="Edit Task"
                      >
                        <HiPencil className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="btn btn-ghost btn-xs text-error"
                        title="Delete Task"
                      >
                        <HiTrash className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn btn-sm btn-ghost"
          >
            Previous
          </button>

          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`btn btn-sm ${
                  page === currentPage ? "btn-primary" : "btn-ghost"
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="btn btn-sm btn-ghost"
          >
            Next
          </button>
        </div>
      )}

      {/* Pagination Info */}
      {sortedTasks.length > 0 && (
        <div className="text-center text-sm text-base-content/70 mt-2">
          Showing {startIndex + 1}-{Math.min(endIndex, sortedTasks.length)} of{" "}
          {sortedTasks.length} tasks
        </div>
      )}
    </div>
  );
}
