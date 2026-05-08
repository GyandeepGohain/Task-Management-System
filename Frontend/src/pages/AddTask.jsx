import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Loader from '../components/Loader'
import {
  createTaskAPI, updateTaskAPI,
  fetchUsersAPI, fetchTasksAPI,
} from '../provider/queries/Task'

const AddTask = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = Boolean(id)

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [form, setForm] = useState({
    title: '', description: '',
    status: 'Todo', assignedTo: '',
  })

  useEffect(() => {
    const init = async () => {
      try {
        const allUsers = await fetchUsersAPI()
        setUsers(allUsers.filter(u => u.role === 'employee'))
        if (isEditing) {
          const allTasks = await fetchTasksAPI()
          const found = allTasks.find(t => t._id === id)
          if (found) {
            setForm({
              title: found.title,
              description: found.description || '',
              status: found.status,
              assignedTo: found.assignedTo?._id || '',
            })
          } else {
            toast.error('Task not found')
            navigate('/')
          }
        }
      } catch (error) {
        toast.error('Failed to load data')
      } finally {
        setFetching(false)
      }
    }
    init()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.assignedTo) {
      toast.error('Title and Assigned User are required')
      return
    }
    setLoading(true)
    try {
      if (isEditing) {
        await updateTaskAPI(id, form)
        toast.success('Task updated successfully!')
      } else {
        await createTaskAPI(form)
        toast.success('Task created successfully!')
      }
      navigate('/')
    } catch (error) {
      if (error.response?.status === 403) {
        toast.error('❌ Access Denied: ' + error.response.data.message)
      } else {
        toast.error(error.response?.data?.message || 'Failed to save task')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ display: 'flex', flex: 1 }}>
        <div className="desktop-sidebar" style={{ flexShrink: 0 }}>
          <Sidebar />
        </div>

        <main style={{ flex: 1, padding: '24px', backgroundColor: '#f0f2f5' }}>
          <h1 style={{ color: '#2c3e50', marginBottom: '24px' }}>
            {isEditing ? '✏️ Edit Task' : '➕ Add New Task'}
          </h1>

          {fetching ? <Loader /> : (
            <div style={{
              backgroundColor: 'white', padding: '32px',
              borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              maxWidth: '600px',
            }}>
              <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '6px',
                    fontWeight: 'bold', color: '#2c3e50', fontSize: '14px' }}>
                    Title *
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Enter task title"
                    style={{
                      width: '100%', padding: '11px 14px', borderRadius: '6px',
                      border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '6px',
                    fontWeight: 'bold', color: '#2c3e50', fontSize: '14px' }}>
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Enter task description"
                    rows={4}
                    style={{
                      width: '100%', padding: '11px 14px', borderRadius: '6px',
                      border: '1px solid #ddd', fontSize: '14px',
                      resize: 'vertical', boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '6px',
                    fontWeight: 'bold', color: '#2c3e50', fontSize: '14px' }}>
                    Assign To *
                  </label>
                  <select
                    value={form.assignedTo}
                    onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                    style={{
                      width: '100%', padding: '11px 14px', borderRadius: '6px',
                      border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box',
                    }}
                  >
                    <option value="">Select an employee</option>
                    {users.map(u => (
                      <option key={u._id} value={u._id}>
                        {u.name} ({u.email})
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <label style={{ display: 'block', marginBottom: '6px',
                    fontWeight: 'bold', color: '#2c3e50', fontSize: '14px' }}>
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    style={{
                      width: '100%', padding: '11px 14px', borderRadius: '6px',
                      border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box',
                    }}
                  >
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      flex: 1, padding: '12px',
                      backgroundColor: isEditing ? '#2980b9' : '#27ae60',
                      color: 'white', border: 'none', borderRadius: '6px',
                      fontSize: '15px', fontWeight: 'bold',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      opacity: loading ? 0.7 : 1,
                    }}
                  >
                    {loading
                      ? (isEditing ? 'Updating...' : 'Creating...')
                      : (isEditing ? '✏️ Update Task' : '➕ Create Task')}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    style={{
                      padding: '12px 20px', backgroundColor: '#95a5a6',
                      color: 'white', border: 'none', borderRadius: '6px',
                      fontSize: '15px', cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default AddTask