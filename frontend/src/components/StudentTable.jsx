// StudentTable: shows all students with Edit / Delete buttons
function StudentTable({ students, onEdit, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Student ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Semester</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.length === 0 ? (
          <tr>
            <td colSpan="7" className="empty">No students found</td>
          </tr>
        ) : (
          students.map((student) => (
            <tr key={student.studentId}>
              <td>{student.studentId}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>{student.semester}</td>
              <td>{student.phone}</td>
              <td>
                <button className="btn-edit" onClick={() => onEdit(student)}>Edit</button>
                <button className="btn-delete" onClick={() => onDelete(student)}>Delete</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}

export default StudentTable
