// MODEL: the only place that reads/writes student data.
// Data is stored in data/students.json
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_FILE = path.join(__dirname, '..', 'data', 'students.json')

function readAll() {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
}

function saveAll(students) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2))
}

const Student = {
  findAll() {
    return readAll()
  },

  findById(studentId) {
    return readAll().find((s) => s.studentId === studentId)
  },

  create(student) {
    const students = readAll()
    students.push(student)
    saveAll(students)
    return student
  },

  update(studentId, newData) {
    const students = readAll()
    const index = students.findIndex((s) => s.studentId === studentId)
    if (index === -1) return null
    students[index] = newData
    saveAll(students)
    return newData
  },

  remove(studentId) {
    const students = readAll()
    const remaining = students.filter((s) => s.studentId !== studentId)
    if (remaining.length === students.length) return false
    saveAll(remaining)
    return true
  },
}

export default Student
