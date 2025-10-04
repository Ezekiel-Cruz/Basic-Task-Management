# 📋 Basic Task Management

A modern, responsive task management application built with React, Tailwind CSS, and DaisyUI. Efficiently organize, track, and manage your tasks with an intuitive user interface.

## ✨ Features

### 🎯 **Core Functionality**

- **Create Tasks** - Add new tasks with title, description, priority, and due date
- **Edit Tasks** - Modify existing tasks with full editing capabilities
- **Delete Tasks** - Remove unwanted tasks
- **Status Management** - Track tasks through Pending → In Progress → Completed

### 🎛️ **Advanced Features**

- **Filter Tasks** - View All, Pending, In Progress, or Completed tasks
- **Sort Tasks** - Organize by due date, priority, or title
- **Priority Levels** - High (🔴), Medium (🟡), Low (🟢) priority indicators
- **Due Date Tracking** - Smart date formatting (Today, Tomorrow, specific dates)
- **Overdue Detection** - Visual indicators for overdue tasks
- **Pagination** - Navigate through tasks with 5 items per page

### 🎨 **User Interface**

- **Dark/Light Theme Toggle** - Switch between themes with persistent storage
- **Responsive Design** - Perfect on desktop, tablet, and mobile
- **Clean Dashboard** - Real-time statistics and task overview
- **Modal Forms** - User-friendly task creation and editing
- **Visual Status Indicators** - Icons and colors for quick task identification

## 🛠️ Built With

- **[React](https://reactjs.org/)** - Frontend framework
- **[Vite](https://vitejs.dev/)** - Build tool and development server
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[DaisyUI](https://daisyui.com/)** - Tailwind CSS components
- **[React Icons](https://react-icons.github.io/react-icons/)** - Icon library

## 🎯 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Ezekiel-Cruz/Basic-Task-Management.git
   cd Basic-Task-Management
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.jsx    # Main dashboard with stats
│   ├── Header.jsx       # Navigation header with theme toggle
│   ├── TaskForm.jsx     # Task creation/editing form
│   ├── TaskList.jsx     # Task list with filters and pagination
│   └── Footer.jsx       # Simple footer
├── data/
│   └── taskData.js      # Sample data and helper functions
├── App.jsx              # Main app component
├── main.jsx             # App entry point
└── index.css            # Global styles and Tailwind imports
```

## 🎮 How to Use

### Creating a Task

1. Click the **"New Task"** button in the dashboard
2. Fill in the task details:
   - Title (required)
   - Description (required)
   - Priority level
   - Due date (required)
3. Click **"Create Task"**

### Managing Tasks

- **Edit**: Click the pencil icon to modify task details
- **Delete**: Click the trash icon to remove a task
- **Change Status**: Use the status buttons (📋 ⏳ ✅) to update progress
- **Filter**: Use filter buttons to view specific task types
- **Sort**: Use the dropdown to organize tasks by date, priority, or title
- **Navigate**: Use pagination controls to browse through multiple pages

### Theme Switching

- Click the sun/moon icon in the header to toggle between light and dark themes
- Your preference is automatically saved

## 🎨 Customization

### Themes

The app supports DaisyUI themes. You can modify themes in `tailwind.config.js`:

```javascript
daisyui: {
  themes: ["light", "dark"], // Add more themes here
}
```

### Task Properties

Extend task functionality by modifying the task structure in `src/data/taskData.js`.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👨‍💻 Author

**Ezekiel Cruz**

- GitHub: [@Ezekiel-Cruz](https://github.com/Ezekiel-Cruz)
- Project Link: [Basic Task Management](https://github.com/Ezekiel-Cruz/Basic-Task-Management)

## 🙏 Acknowledgments

- Built with React and modern web technologies
- Styled with Tailwind CSS and DaisyUI
- Icons provided by React Icons (Heroicons)

## 🔧 Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

---

⭐ **Star this repository if you found it helpful!**
