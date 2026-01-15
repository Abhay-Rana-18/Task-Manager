# Task Manager - Full Stack Application

A modern, full-stack Task Management application built with React and Node.js, featuring a clean Google-inspired design, custom toast notifications, and real-time task management.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.2.0-blue.svg)

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd Koders

# Install dependencies (both frontend and backend)
npm run install:all

# Run backend (Terminal 1)
npm run dev:backend

# Run frontend (Terminal 2)
npm run dev:frontend
```

> **Note**: Frontend and backend have **separate** `node_modules` folders. The root `package.json` only contains convenience scripts for managing both projects.

Visit:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Contributing](#contributing)

---

## ✨ Features

### Task Management
- ✅ **Create Tasks** - Add new tasks with title and description
- ✅ **View Tasks** - Display all tasks in a responsive grid
- ✅ **Edit Tasks** - Update existing tasks via modal
- ✅ **Delete Tasks** - Remove tasks with confirmation
- ✅ **Toggle Status** - Mark tasks as completed or pending
- ✅ **Filter Tasks** - Filter by all, pending, or completed

### User Experience
- 🎨 **Clean Design** - Google-inspired minimal interface
- 🔔 **Toast Notifications** - Custom notifications (no browser alerts)
- 📊 **Real-time Statistics** - Live task count dashboard
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- ⚡ **Fast Performance** - Optimized with Vite and efficient state management

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Zustand** - State management
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

---

## 📁 Project Structure

```
Koders/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API integration
│   │   ├── store/           # Zustand state management
│   │   └── styles/          # CSS and theme variables
│   ├── public/              # Static assets
│   ├── index.html           # HTML template
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
│
├── backend/                 # Node.js backend application
│   ├── controllers/         # Request handlers
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── public/              # Static files (optional)
│   ├── server.js            # Express server
│   ├── package.json         # Backend dependencies
│   └── .env                 # Environment variables
│
├── package.json             # Root package.json for scripts
├── .gitignore               # Git ignore rules
├── README.md                # This file
└── QUICKSTART.md            # Quick start guide
```

---

## 💻 Installation

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd Koders
```

### Step 2: Install Dependencies

**Option 1: Install all at once (recommended)**
```bash
npm run install:all
```

**Option 2: Install separately**
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 3: Configure Environment Variables

**Backend** (`backend/.env`):
```env
PORT=5000
MONGODB_URI=mongodb+srv://abhay18:lvxpPiCuRe0n2wEF@atlascluster.vmitatq.mongodb.net/raw?retryWrites=true&w=majority
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🚀 Running the Application

### Development Mode

**Option 1: Run both servers concurrently (recommended)**
```bash
npm run dev
```

**Option 2: Run separately**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend:**
```bash
cd backend
npm start
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Get All Tasks
```http
GET /tasks
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete project",
    "description": "Finish the task manager app",
    "status": "pending",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

#### Create Task
```http
POST /tasks
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description"
}
```

#### Update Task
```http
PUT /tasks/:id
Content-Type: application/json

{
  "title": "Updated Task",
  "description": "Updated description"
}
```

#### Delete Task
```http
DELETE /tasks/:id
```

#### Toggle Task Status
```http
PATCH /tasks/:id/status
```

---

## 🌍 Environment Variables

### Backend (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://abhay18:lvxpPiCuRe0n2wEF@atlascluster.vmitatq.mongodb.net/raw?retryWrites=true&w=majority` |

### Frontend (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000/api` |

---

## 📜 Scripts

### Root Level (Project Management)
```bash
npm run install:all      # Install both frontend and backend dependencies
npm run install:backend  # Install backend dependencies only
npm run install:frontend # Install frontend dependencies only
npm run dev:backend      # Run backend development server
npm run dev:frontend     # Run frontend development server
npm run build:frontend   # Build frontend for production
```

> **Note**: The root `package.json` contains only management scripts. Each project (frontend/backend) maintains its own dependencies.

### Backend
```bash
npm start              # Start production server
npm run dev            # Start development server with nodemon
```

### Frontend
```bash
npm run dev            # Start development server
npm run build          # Build for production
npm run preview        # Preview production build
```

---

## 🎨 Design System

### Color Palette
- **Primary**: Google Blue (#1a73e8)
- **Success**: Green (#1e8e3e)
- **Error**: Red (#d93025)
- **Warning**: Orange (#f9ab00)
- **Background**: White (#ffffff)
- **Text**: Dark Gray (#202124)

### Typography
- **Font Family**: Inter, system fonts
- **Headings**: 500-700 weight
- **Body**: 400 weight

---

## 🧪 Testing

### Manual Testing Checklist
- [ ] Create a new task
- [ ] Edit an existing task
- [ ] Delete a task
- [ ] Toggle task status
- [ ] Filter tasks (all, pending, completed)
- [ ] Test responsive design on different screen sizes
- [ ] Verify toast notifications appear correctly

---

## 🐛 Troubleshooting

### Backend won't start
- Ensure MongoDB is running
- Check if port 5000 is available
- Verify `.env` file exists in backend folder

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Verify CORS is enabled in backend

### Tasks not loading
- Check MongoDB connection
- Verify API endpoints are accessible
- Check browser console for errors

---

## 📝 License

This project is part of the Koders internship assessment.

---

## 👥 Contributing

This is an assessment project. Feel free to fork and modify for your own use!

---

## 🙏 Acknowledgments

- Google Material Design for design inspiration
- React and Node.js communities
- MongoDB documentation

---

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ using React, Node.js, and MongoDB**
