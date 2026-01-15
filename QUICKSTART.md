# 🚀 Quick Start Guide - Task Manager

Get up and running with the Task Manager application in under 5 minutes!

---

## ⚡ Prerequisites

- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

---

## 📥 Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Koders
```

### 2. Install Dependencies

Each part (frontend and backend) has its own `node_modules`:

**Option 1: Install all at once**
```bash
npm run install:all
```

**Option 2: Install separately**
```bash
# Backend
npm run install:backend

# Frontend
npm run install:frontend
```

> **Note**: The root `package.json` only contains management scripts. Frontend and backend maintain their own separate dependencies in their respective `node_modules` folders.

### 3. Set Up Environment Variables

**Backend** - Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://abhay18:lvxpPiCuRe0n2wEF@atlascluster.vmitatq.mongodb.net/raw?retryWrites=true&w=majority
```

**Frontend** - Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🏃 Running the Application

### Run in Separate Terminals (Recommended)

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

### Alternative: Run from subdirectories

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

---

## 🌐 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

---

## ✅ Quick Test

1. **Create a Task**
   - Fill in the "Create New Task" form
   - Click "Create Task"
   - See success toast notification

2. **View Tasks**
   - Tasks appear in the grid below
   - See real-time statistics in the header

3. **Edit a Task**
   - Click "Edit" on any task
   - Modify in the modal
   - Click "Save Changes"

4. **Toggle Status**
   - Click "Complete" to mark as done
   - Click "Pending" to mark as incomplete

5. **Filter Tasks**
   - Click "All Tasks", "Pending", or "Completed"
   - View filtered results

6. **Delete a Task**
   - Click "Delete" on any task
   - Confirm deletion

---

## 🎯 Features at a Glance

- ✅ Create, Read, Update, Delete tasks
- 🔔 Custom toast notifications
- 📊 Real-time statistics
- 🎨 Clean, Google-inspired design
- 📱 Fully responsive
- ⚡ Fast and optimized

---

## 🐛 Common Issues

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
```

### Port Already in Use
```bash
# Backend (change in backend/.env)
PORT=5001

# Frontend (change in vite.config.js)
server: { port: 3001 }
```

### CORS Error
- Ensure backend is running
- Check `VITE_API_URL` in frontend/.env
- Verify backend CORS configuration

---

## 📦 Project Structure

```
Koders/
├── frontend/          # React app (Port 3000)
├── backend/           # Express API (Port 5000)
├── package.json       # Root scripts
└── README.md          # Full documentation
```

---

## 🔧 Useful Commands

```bash
# Install dependencies
npm run install:all

# Run both servers
npm run dev

# Run backend only
npm run start:backend

# Run frontend only
npm run start:frontend

# Build frontend for production
cd frontend && npm run build
```

---

## 📚 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Explore the [API documentation](./README.md#api-documentation)
- Check the [backend README](./backend/README.md)
- Check the [frontend README](./frontend/README.md)

---

## 🎉 You're All Set!

The Task Manager is now running. Start creating and managing your tasks!

**Need help?** Check the main README.md or create an issue.

---

**Happy Task Managing! 📋✨**
