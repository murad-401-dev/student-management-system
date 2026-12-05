import StudentTable from './StudentTable'

// Dashboard: shows total number of students + the student table
function Dashboard({ totalStudents, students, onEdit, onDelete }) {
  return (
    <div className="card">
      <h2>Dashboard</h2>
      <div className="stat">
        Total Students
        <strong>{totalStudents}</strong>
      </div>
      <StudentTable students={students} onEdit={onEdit} onDelete={onDelete} />
    </div>
  )
}

export default Dashboard
