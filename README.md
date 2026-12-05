# Student Management System

A web app for administrators to **add, view, update, delete and search** student records.

- **Frontend:** React (Vite), the **View**
- **Backend:** Node.js + Express, following **MVC** (Model, Controller, Routes)
- **Storage:** `backend/data/students.json`

## MVC Flow

```
React View (component)
   → services/studentApi.js   (fetch request)
   → backend/routes            (which URL → which controller)
   → backend/controllers       (validation + logic)
   → backend/models            (read/write data)
   → JSON response → React updates the screen
```

## Folder Structure

```
student-management/
├── backend/
│   ├── server.js                       # Express app, port 5000
│   ├── routes/studentRoutes.js         # URL → controller
│   ├── controllers/studentController.js
│   ├── models/Student.js               # data access
│   └── data/students.json              # stored students
└── frontend/
    ├── vite.config.js                  # /api proxy → backend
    └── src/
        ├── App.jsx                     # main state + handlers
        ├── services/studentApi.js      # API calls
        ├── components/
        │   ├── Dashboard.jsx           # total students + table
        │   ├── StudentTable.jsx        # list with Edit/Delete
        │   ├── StudentForm.jsx         # Add + Update form
        │   └── SearchBar.jsx           # search input
        └── utils/
            ├── search.js               # filter by name / ID
            └── confirmDelete.js        # delete confirmation
```

## API Endpoints

| Method | URL                   | Action            |
|--------|-----------------------|-------------------|
| GET    | /api/students         | Get all students  |
| GET    | /api/students/:id     | Get one student   |
| POST   | /api/students         | Add a student     |
| PUT    | /api/students/:id     | Update a student  |
| DELETE | /api/students/:id     | Delete a student  |

## How to Run

Open two terminals:

```bash
# Terminal 1: backend
cd backend
npm install
npm start          # http://localhost:5000

# Terminal 2: frontend
cd frontend
npm install
npm run dev        # open the URL it prints
```

## Team Contribution

| Member | Branch | Work |
|--------|--------|------|
| Murad  | `murad`  | Backend MVC: server, model, controller, routes |
| Tikhfa | `tikhfa` | Add + Update Student: form, API service |
| Ayon   | `ayon`   | Dashboard, View table, Search, Delete confirmation |
