import express from 'express'
import studentRoutes from './routes/studentRoutes.js'

const app = express()
const PORT = 5000

app.use(express.json()) // read JSON from request body

// Home route: shows that the backend is running
app.get('/', (req, res) => {
  res.send('Student Management API is running. Student data: /api/students')
})

// All student URLs start with /api/students
app.use('/api/students', studentRoutes)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
