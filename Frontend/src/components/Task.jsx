import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import { deleteTaskAPI, updateTaskAPI } from '../provider/queries/Task'

const statusColors = {
  Todo: '#f39c12',
  'In Progress': '#2980b9',
  Completed: '#27ae60',
}

const Task = ({ task, onUpdate, onDelete }) => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const isAdmin = user?.role === 'admin'
  const isAssignedToMe = task.assignedTo?._id === user?._id

  const handleDelete = async () => {
    if (!window.confirm('Delete this task?')) return
    try {
      await deleteTaskAPI(task._id)
      onDelete(task._id)
      toast.success('Task deleted!')
    } catch (error) {
      if (error.response?.status === 403) {
        toast.error('❌ Access Denied: ' + error.response.data.message)
      } else {
        toast.error('Failed to delete task')
      }
    }
  }

  const handleStatusChange = async (e) => {
    try {
      const updated = await updateTaskAPI(task._id, { status: e.target.value })
      onUpdate(updated)
      toast.success('Status updated!')
    } catch (error) {
      if (error.response?.status === 403) {
        toast.error('❌ Access Denied: ' + error.response.data.message)
      } else {
        toast.error('Failed to update status')
      }
    }
  }

  return (
    <div style={{
      backgroundColor: 'white', padding: '20px',
      borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      borderLeft: `4px solid ${statusColors[task.status] || '#95a5a6'}`,
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px',
      }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 8px', color: '#2c3e50', fontSize: '16px' }}>
            {task.title}
          </h3>
          <p style={{ margin: '0 0 12px', color: '#7f8c8d', fontSize: '14px' }}>
            {task.description || 'No description provided'}
          </p>
          <div style={{
            display: 'flex', gap: '16px',
            fontSize: '13px', color: '#95a5a6', flexWrap: 'wrap',
          }}>
            <span>👤 {task.assignedTo?.name || 'Unassigned'}</span>
            <span>✉️ {task.assignedTo?.email}</span>
            <span>📅 {new Date(task.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'flex-end', gap: '10px',
        }}>
          <span style={{
            backgroundColor: statusColors[task.status] || '#95a5a6',
            color: 'white', padding: '4px 12px',
            borderRadius: '20px', fontSize: '12px',
            fontWeight: 'bold', whiteSpace: 'nowrap',
          }}>
            {task.status}
          </span>

          {(isAdmin || isAssignedToMe) && (
            <select
              value={task.status}
              onChange={handleStatusChange}
              style={{
                padding: '6px 10px', borderRadius: '4px',
                border: '1px solid #ddd', fontSize: '13px', cursor: 'pointer',
              }}
            >
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          )}
          
          {isAdmin && (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => navigate(`/edit-task/${task._id}`)}
                style={{
                  backgroundColor: '#2980b9', color: 'white',
                  border: 'none', padding: '6px 14px',
                  borderRadius: '4px', cursor: 'pointer', fontSize: '13px',
                }}
              >
                ✏️ Edit
              </button>
              <button
                onClick={handleDelete}
                style={{
                  backgroundColor: '#e74c3c', color: 'white',
                  border: 'none', padding: '6px 14px',
                  borderRadius: '4px', cursor: 'pointer', fontSize: '13px',
                }}
              >
                🗑 Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Task