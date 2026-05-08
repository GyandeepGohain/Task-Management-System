import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Sidebar = ({ onNavigate }) => {
  const { user } = useAuth()

  const linkStyle = ({ isActive }) => ({
    display: 'block', padding: '12px 20px',
    color: isActive ? '#fff' : '#bdc3c7',
    backgroundColor: isActive ? '#34495e' : 'transparent',
    textDecoration: 'none', borderRadius: '4px',
    marginBottom: '4px', fontSize: '14px',
    fontWeight: isActive ? 'bold' : 'normal',
    transition: 'all 0.2s',
  })

  return (
    <div style={{
      width: '220px', backgroundColor: '#2c3e50',
      padding: '20px 12px', minHeight: '100%', position: 'relative',
    }}>
      <h3 style={{
        color: '#ecf0f1', marginBottom: '24px', fontSize: '12px',
        textTransform: 'uppercase', letterSpacing: '1px', padding: '0 8px',
      }}>
        Navigation
      </h3>

      <nav onClick={onNavigate}>
        <NavLink to="/" end style={linkStyle}>
          🏠 Dashboard
        </NavLink>

        {user?.role === 'admin' && (
          <NavLink to="/add-task" style={linkStyle}>
            ➕ Add Task
          </NavLink>
        )}
      </nav>

      <div style={{
        position: 'absolute', bottom: '20px', left: '12px',
        width: '196px', backgroundColor: '#34495e',
        padding: '12px', borderRadius: '6px',
        fontSize: '12px', color: '#bdc3c7',
      }}>
        <div><strong style={{ color: '#fff' }}>Role:</strong> {user?.role}</div>
        <div style={{ marginTop: '4px' }}>
          <strong style={{ color: '#fff' }}>Email:</strong> {user?.email}
        </div>
      </div>
    </div>
  )
}

export default Sidebar