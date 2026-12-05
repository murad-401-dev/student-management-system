// Shows a browser confirmation popup before deleting.
// Returns true if the user clicks OK, false if they click Cancel.
export function confirmDelete(student) {
  return window.confirm(`Are you sure you want to delete ${student.name} (ID: ${student.studentId})?`)
}
