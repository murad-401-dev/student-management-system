// Returns only the students whose name or ID contains the search text
// (case-insensitive). Empty search = return everyone.
export function filterStudents(students, searchTerm) {
  const term = searchTerm.trim().toLowerCase()
  if (term === '') return students

  return students.filter(
    (s) => s.name.toLowerCase().includes(term) || s.studentId.toLowerCase().includes(term)
  )
}
