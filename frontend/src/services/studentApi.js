// All communication with the backend API lives here.
const API_URL = '/api/students'

async function request(url, options) {
  const res = await fetch(url, options)
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Something went wrong')
  return data
}

const jsonHeaders = { 'Content-Type': 'application/json' }

export function getStudents() {
  return request(API_URL)
}

export function addStudent(student) {
  return request(API_URL, { method: 'POST', headers: jsonHeaders, body: JSON.stringify(student) })
}

export function updateStudent(oldId, student) {
  return request(`${API_URL}/${oldId}`, { method: 'PUT', headers: jsonHeaders, body: JSON.stringify(student) })
}

export function deleteStudent(studentId) {
  return request(`${API_URL}/${studentId}`, { method: 'DELETE' })
}
