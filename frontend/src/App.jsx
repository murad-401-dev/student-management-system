import { useEffect, useState } from 'react'
import Dashboard from './components/Dashboard'
import StudentForm from './components/StudentForm'
import SearchBar from './components/SearchBar'
import { filterStudents } from './utils/search'
import { confirmDelete } from './utils/confirmDelete'
import * as studentApi from './services/studentApi'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [editingStudent, setEditingStudent] = useState(null) // null = Add mode
  const [searchTerm, setSearchTerm] = useState('')
  const [error, setError] = useState('')

  // Get the latest student list from the backend
  async function loadStudents() {
    try {
      setStudents(await studentApi.getStudents())
      setError('')
    } catch {
      setError('Cannot connect to the backend. Is it running on port 5000?')
    }
  }

  // Run once when the page opens
  useEffect(() => {
    loadStudents()
  }, [])

  // Add a new student OR update an existing one.
  // Returns an error message, or null when it worked.
  async function handleSave(student) {
    try {
      if (editingStudent) {
        await studentApi.updateStudent(editingStudent.studentId, student)
        setEditingStudent(null)
      } else {
        await studentApi.addStudent(student)
      }
      await loadStudents()
      return null
    } catch (err) {
      return err.message
    }
  }

  async function handleDelete(student) {
    if (!confirmDelete(student)) return
    try {
      await studentApi.deleteStudent(student.studentId)
      if (editingStudent?.studentId === student.studentId) setEditingStudent(null)
      await loadStudents()
    } catch (err) {
      setError(err.message)
    }
  }

  const visibleStudents = filterStudents(students, searchTerm)

  return (
    <div className="container">
      <h1>Student Management System</h1>
      {error && <p className="error">{error}</p>}

      <StudentForm
        editingStudent={editingStudent}
        onSave={handleSave}
        onCancel={() => setEditingStudent(null)}
      />

      <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />

      <Dashboard
        totalStudents={students.length}
        students={visibleStudents}
        onEdit={setEditingStudent}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App
