import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import moment from 'moment'
import { useAuth } from '../context/AuthContext'
import { fetchTasksAPI } from '../provider/queries/Task'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Task from '../components/Task'
import Loader from '../components/Loader'
import CustomPieChart from '../components/CustomPieChart'
import CustomBarChart from '../components/CustomBarChart'
import RecentTasks from '../components/RecentTasks'

const PIE_COLORS = ['#f39c12', '#2980b9', '#27ae60']

const Home = () => {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await fetchTasksAPI()
        setTasks(data)
      } catch (error) {
        toast.error('Failed to fetch tasks')
      } finally {
        setLoading(false)
      }
    }
    loadTasks()
  }, [])
  const handleTaskUpdate = (updatedTask) => {
    setTasks(prev => prev.map(t => t._id === updatedTask._id ? updatedTask : t))
  }

  const handleTaskDelete = (deletedId) => {
    setTasks(prev => prev.filter(t => t._id !== deletedId))
  }
  const total = tasks.length
  const Todo = tasks.filter(t => t.status === 'Todo').length
  const inProgress = tasks.filter(t => t.status === 'In Progress').length
  const completed = tasks.filter(t => t.status === 'Completed').length

  const chartData = [
    { status: 'Todo', count: Todo },
    { status: 'In Progress', count: inProgress },
    { status: 'Completed', count: completed },
  ]

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ display: 'flex', flex: 1 }}>
        <div className="desktop-sidebar" style={{ flexShrink: 0 }}>
          <Sidebar />
        </div>

        <main style={{
          flex: 1, padding: '24px',
          backgroundColor: '#f0f2f5', minWidth: 0,
        }}>
          
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            {[
              { key: 'dashboard', label: '📊 Dashboard' },
              { key: 'tasks', label: '📋 All Tasks' },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  padding: '10px 24px',
                  backgroundColor: activeTab === tab.key ? '#2c3e50' : 'white',
                  color: activeTab === tab.key ? 'white' : '#2c3e50',
                  border: '2px solid #2c3e50',
                  borderRadius: '6px', cursor: 'pointer',
                  fontSize: '14px', fontWeight: 'bold',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading ? <Loader /> : (
            <>
              
              {activeTab === 'dashboard' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                  <div style={{
                    background: 'linear-gradient(135deg, #2980b9, #6c3ebf)',
                    borderRadius: '12px', padding: '28px 32px',
                    color: 'white', display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center', flexWrap: 'wrap', gap: '16px',
                  }}>
                    <div>
                      <h2 style={{ margin: '0 0 6px', fontSize: 'clamp(18px, 3vw, 26px)' }}>
                        Welcome back, {user?.name}! 👋
                      </h2>
                      <p style={{ margin: '0 0 4px', opacity: 0.85, fontSize: '14px' }}>
                        {moment().format('dddd, Do MMMM YYYY')}
                      </p>
                      <p style={{ margin: 0, opacity: 0.7, fontSize: '13px' }}>
                        {user?.role === 'admin'
                          ? 'You can manage all tasks and users.'
                          : 'View and update your assigned tasks below.'}
                      </p>
                    </div>
                    {user?.role === 'admin' && (
                      <a href="/add-task" style={{
                        backgroundColor: 'white', color: '#2980b9',
                        padding: '10px 22px', borderRadius: '8px',
                        textDecoration: 'none', fontWeight: 'bold',
                        fontSize: '14px', whiteSpace: 'nowrap',
                      }}>
                        + Add New Task
                      </a>
                    )}
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '16px',
                  }}>
                    {[
                      { label: 'Total Tasks', value: total, color: '#2980b9' },
                      { label: 'TOdo', value: Todo, color: '#f39c12' },
                      { label: 'In Progress', value: inProgress, color: '#8e44ad' },
                      { label: 'Completed', value: completed, color: '#27ae60' },
                    ].map(stat => (
                      <div key={stat.label} style={{
                        backgroundColor: 'white', padding: '20px 24px',
                        borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                        borderLeft: `4px solid ${stat.color}`,
                      }}>
                        <p style={{ margin: '0 0 8px', fontSize: '13px',
                          color: '#7f8c8d', fontWeight: '500' }}>
                          {stat.label}
                        </p>
                        <p style={{ margin: 0, fontSize: '32px',
                          fontWeight: 'bold', color: '#2c3e50' }}>
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '20px',
                  }}>
                    <div style={{
                      backgroundColor: 'white', padding: '24px',
                      borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    }}>
                      <h3 style={{ margin: '0 0 16px', color: '#2c3e50',
                        fontSize: '15px', fontWeight: '600' }}>
                        📊 Task Status Distribution
                      </h3>
                      <CustomPieChart data={chartData} colors={PIE_COLORS} />
                    </div>

                    <div style={{
                      backgroundColor: 'white', padding: '24px',
                      borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    }}>
                      <h3 style={{ margin: '0 0 16px', color: '#2c3e50',
                        fontSize: '15px', fontWeight: '600' }}>
                        📁 Tasks by Status
                      </h3>
                      <CustomBarChart data={chartData} />
                    </div>
                  </div>

                  <RecentTasks tasks={recentTasks} />
                </div>
              )}

              {activeTab === 'tasks' && (
                <div>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', marginBottom: '20px',
                    flexWrap: 'wrap', gap: '12px',
                  }}>
                    <h2 style={{ margin: 0, color: '#2c3e50' }}>
                      {user?.role === 'admin' ? 'All Tasks' : 'My Tasks'}
                      <span style={{
                        marginLeft: '10px', fontSize: '14px',
                        backgroundColor: '#2980b9', color: 'white',
                        padding: '3px 10px', borderRadius: '20px',
                      }}>
                        {tasks.length}
                      </span>
                    </h2>
                    {user?.role === 'admin' && (
                      <a href="/add-task" style={{
                        backgroundColor: '#27ae60', color: 'white',
                        padding: '10px 20px', borderRadius: '6px',
                        textDecoration: 'none', fontWeight: 'bold', fontSize: '14px',
                      }}>
                        + Add Task
                      </a>
                    )}
                  </div>

                  {tasks.length === 0 ? (
                    <div style={{
                      backgroundColor: 'white', padding: '60px',
                      borderRadius: '12px', textAlign: 'center', color: '#7f8c8d',
                    }}>
                      No tasks found
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {tasks.map(task => (
                        <Task
                          key={task._id}
                          task={task}
                          onUpdate={handleTaskUpdate}
                          onDelete={handleTaskDelete}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default Home