import { useEffect, useState } from 'react'

const emptyForm = { name: '', studentId: '', email: '', department: '', semester: '', phone: '' }

// StudentForm: used for BOTH Add and Update.
// If editingStudent is given, the form is filled with that student's data.
function StudentForm({ editingStudent, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  // When Edit is clicked, put that student's info into the form
  useEffect(() => {
    setForm(editingStudent || emptyForm)
    setError('')
  }, [editingStudent])

  // One handler for every input, using the input's "name"
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault() // stop page reload

    const hasEmpty = Object.values(form).some((value) => value.trim() === '')
    if (hasEmpty) return setError('Please fill in all fields.')

    const saveError = await onSave(form)
    if (saveError) return setError(saveError)

    setForm(emptyForm)
    setError('')
  }

  return (
    <div className="card">
      <h2>{editingStudent ? 'Update Student' : 'Add Student'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>Student Name
            <input name="name" value={form.name} onChange={handleChange} />
          </label>
          <label>Student ID
            <input name="studentId" value={form.studentId} onChange={handleChange} />
          </label>
          <label>Email
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </label>
          <label>Department
            <select name="department" value={form.department} onChange={handleChange}>
              <option value="">Select department</option>
              <option value="CSE">CSE</option>
              <option value="SWE">SWE</option>
              <option value="EEE">EEE</option>
              <option value="BBA">BBA</option>
              <option value="English">English</option>
            </select>
          </label>
          <label>Semester
            <input type="number" min="1" max="12" name="semester" value={form.semester} onChange={handleChange} />
          </label>
          <label>Phone Number
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
          </label>
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn-primary">
          {editingStudent ? 'Update Student' : 'Add Student'}
        </button>
        {editingStudent && (
          <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
        )}
      </form>
    </div>
  )
}

export default StudentForm
