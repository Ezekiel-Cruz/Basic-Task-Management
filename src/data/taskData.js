// Sample task data template
export const initialTasks = [
  {
    id: 1,
    title: "Complete project proposal",
    description:
      "Write and submit the Q4 project proposal with detailed timeline and budget",
    priority: "high",
    status: "pending",
    dueDate: "2025-10-15",
    createdAt: "2025-10-01",
    updatedAt: "2025-10-01",
  },
  {
    id: 2,
    title: "Review code changes",
    description: "Review pull request #123 for the new authentication system",
    priority: "medium",
    status: "in-progress",
    dueDate: "2025-10-10",
    createdAt: "2025-10-02",
    updatedAt: "2025-10-04",
  },
  {
    id: 3,
    title: "Update documentation",
    description: "Update API documentation with new endpoints and examples",
    priority: "low",
    status: "completed",
    dueDate: "2025-10-05",
    createdAt: "2025-09-28",
    updatedAt: "2025-10-03",
  },
  {
    id: 4,
    title: "Team standup meeting",
    description: "Daily standup meeting with development team at 9:00 AM",
    priority: "medium",
    status: "pending",
    dueDate: "2025-10-08",
    createdAt: "2025-10-04",
    updatedAt: "2025-10-04",
  },
  {
    id: 5,
    title: "Fix critical bug in payment system",
    description:
      "Urgent: Payment processing is failing for credit card transactions",
    priority: "high",
    status: "in-progress",
    dueDate: "2025-10-06",
    createdAt: "2025-10-04",
    updatedAt: "2025-10-04",
  },
  {
    id: 6,
    title: "Prepare client presentation",
    description: "Design and finalize slides for upcoming client pitch",
    priority: "medium",
    status: "pending",
    dueDate: "2025-10-12",
    createdAt: "2025-10-03",
    updatedAt: "2025-10-03",
  },
  {
    id: 7,
    title: "Database optimization",
    description: "Run queries and optimize indexes for faster performance",
    priority: "high",
    status: "pending",
    dueDate: "2025-10-14",
    createdAt: "2025-10-02",
    updatedAt: "2025-10-02",
  },
  {
    id: 8,
    title: "Conduct security audit",
    description: "Review system logs and apply security patches",
    priority: "high",
    status: "pending",
    dueDate: "2025-10-20",
    createdAt: "2025-10-01",
    updatedAt: "2025-10-01",
  },
  {
    id: 9,
    title: "Onboard new team member",
    description:
      "Prepare accounts, access, and orientation material for new developer",
    priority: "medium",
    status: "pending",
    dueDate: "2025-10-09",
    createdAt: "2025-10-04",
    updatedAt: "2025-10-04",
  },
  {
    id: 10,
    title: "Deploy staging environment",
    description: "Set up staging server and deploy latest build for QA testing",
    priority: "high",
    status: "pending",
    dueDate: "2025-10-11",
    createdAt: "2025-10-03",
    updatedAt: "2025-10-03",
  },
  {
    id: 11,
    title: "Gather user feedback",
    description: "Send feedback forms to beta testers and compile responses",
    priority: "low",
    status: "pending",
    dueDate: "2025-10-18",
    createdAt: "2025-10-02",
    updatedAt: "2025-10-02",
  },
  {
    id: 12,
    title: "Test mobile responsiveness",
    description: "Verify UI/UX across iOS and Android devices",
    priority: "medium",
    status: "in-progress",
    dueDate: "2025-10-13",
    createdAt: "2025-10-03",
    updatedAt: "2025-10-04",
  },
  {
    id: 13,
    title: "Organize knowledge base",
    description:
      "Restructure and categorize internal wiki for easier navigation",
    priority: "low",
    status: "pending",
    dueDate: "2025-10-25",
    createdAt: "2025-10-01",
    updatedAt: "2025-10-01",
  },
  {
    id: 14,
    title: "Monitor server health",
    description: "Track server uptime and address load-balancing issues",
    priority: "high",
    status: "in-progress",
    dueDate: "2025-10-07",
    createdAt: "2025-10-04",
    updatedAt: "2025-10-04",
  },
  {
    id: 15,
    title: "Plan team building activity",
    description:
      "Coordinate venue and activities for monthly team bonding event",
    priority: "low",
    status: "pending",
    dueDate: "2025-10-30",
    createdAt: "2025-10-02",
    updatedAt: "2025-10-02",
  },
];

// Task status options
export const taskStatuses = [
  { value: "pending", label: "Pending", icon: "📋", color: "info" },
  { value: "in-progress", label: "In Progress", icon: "⏳", color: "warning" },
  { value: "completed", label: "Completed", icon: "✅", color: "success" },
];

// Task priority options
export const taskPriorities = [
  { value: "low", label: "Low Priority", icon: "🟢", color: "success" },
  { value: "medium", label: "Medium Priority", icon: "🟡", color: "warning" },
  { value: "high", label: "High Priority", icon: "🔴", color: "error" },
];

// Default task template for new tasks
export const defaultTask = {
  title: "",
  description: "",
  priority: "medium",
  status: "pending",
  dueDate: "",
  createdAt: new Date().toISOString().split("T")[0],
  updatedAt: new Date().toISOString().split("T")[0],
};

// Helper function to generate unique task ID
export const generateTaskId = () => {
  return Date.now() + Math.random();
};

// Helper function to format date for display
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return "Tomorrow";
  } else {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
    });
  }
};

// Helper function to check if task is overdue
export const isTaskOverdue = (dueDate, status) => {
  return status !== "completed" && new Date(dueDate) < new Date();
};

// Helper function to get priority configuration
export const getPriorityConfig = (priority) => {
  return taskPriorities.find((p) => p.value === priority) || taskPriorities[1];
};

// Helper function to get status configuration
export const getStatusConfig = (status) => {
  return taskStatuses.find((s) => s.value === status) || taskStatuses[0];
};
