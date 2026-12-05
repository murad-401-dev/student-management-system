// CONTROLLER: receives the request, uses the Model, sends the response.
import Student from '../models/Student.js'

const FIELDS = ['name', 'studentId', 'email', 'department', 'semester', 'phone']

// Keep only the allowed fields and turn them into trimmed strings
function cleanStudent(body) {
  const student = {}
  FIELDS.forEach((field) => {
    student[field] = String(body[field] ?? '').trim()
  })
  return student
}

function hasEmptyField(student) {
  return FIELDS.some((field) => student[field] === '')
}

// GET /api/students
export function getStudents(req, res) {
  res.json(Student.findAll())
}

// GET /api/students/:id
export function getStudentById(req, res) {
  const student = Student.findById(req.params.id)
  if (!student) return res.status(404).json({ message: 'Student not found' })
  res.json(student)
}

// POST /api/students
export function createStudent(req, res) {
  const student = cleanStudent(req.body)
  if (hasEmptyField(student)) return res.status(400).json({ message: 'All fields are required' })
  if (Student.findById(student.studentId)) {
    return res.status(400).json({ message: 'A student with this ID already exists' })
  }
  res.status(201).json(Student.create(student))
}

// PUT /api/students/:id
export function updateStudent(req, res) {
  const oldId = req.params.id
  const student = cleanStudent(req.body)
  if (hasEmptyField(student)) return res.status(400).json({ message: 'All fields are required' })
  if (!Student.findById(oldId)) return res.status(404).json({ message: 'Student not found' })
  if (student.studentId !== oldId && Student.findById(student.studentId)) {
    return res.status(400).json({ message: 'A student with this ID already exists' })
  }
  res.json(Student.update(oldId, student))
}

// DELETE /api/students/:id
export function deleteStudent(req, res) {
  const deleted = Student.remove(req.params.id)
  if (!deleted) return res.status(404).json({ message: 'Student not found' })
  res.json({ message: 'Student deleted' })
}
