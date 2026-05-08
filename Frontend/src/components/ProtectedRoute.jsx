import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" />

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', flexDirection: 'column',
        gap: '16px', backgroundColor: '#f0f2f5',
      }}>
        <div style={{ fontSize: '64px' }}>🚫</div>
        <h2 style={{ color: '#e74c3c' }}>403 — Access Denied</h2>
        <p style={{ color: '#7f8c8d' }}>
          You don't have permission to access this page.
        </p>
        <a href="/" style={{
          backgroundColor: '#2c3e50', color: 'white',
          padding: '10px 24px', borderRadius: '6px',
          textDecoration: 'none', fontWeight: 'bold',
        }}>
          ← Back to Dashboard
        </a>
      </div>
    )
  }

  return children
}

export default ProtectedRoute