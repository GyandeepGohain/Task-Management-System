import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdMenu, MdClose } from 'react-icons/md'
import { useAuth } from '../context/AuthContext'
import Sidebar from './Sidebar'

const roleColors = { admin: '#e74c3c', employee: '#27ae60' }

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [openMenu, setOpenMenu] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <nav style={{
        backgroundColor: '#2c3e50', color: 'white',
        padding: '12px 24px', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="hamburger-btn"
            style={{
              background: 'none', border: 'none',
              color: 'white', cursor: 'pointer', padding: '4px',
            }}
          >
            {openMenu ? <MdClose size={26} /> : <MdMenu size={26} />}
          </button>
          <Link to="/" style={{
            color: 'white', textDecoration: 'none',
            fontSize: '18px', fontWeight: 'bold',
          }}>
            📋 Task Manager
          </Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <div style={{
            backgroundColor: roleColors[user?.role] || '#7f8c8d',
            padding: '4px 14px', borderRadius: '20px',
            fontSize: '12px', fontWeight: 'bold',
          }}>
            {user?.name} | {user?.role?.toUpperCase()}
          </div>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: '#e74c3c', color: 'white',
              border: 'none', padding: '7px 16px',
              borderRadius: '6px', cursor: 'pointer', fontSize: '13px',
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      {openMenu && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex' }}>
          <div
            onClick={() => setOpenMenu(false)}
            style={{
              position: 'absolute', inset: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
            }}
          />
          <div style={{
            position: 'relative', zIndex: 210,
            width: '260px', backgroundColor: '#2c3e50',
            height: '100%', boxShadow: '4px 0 20px rgba(0,0,0,0.3)',
          }}>
            <button
              onClick={() => setOpenMenu(false)}
              style={{
                position: 'absolute', top: '12px', right: '12px',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                color: 'white', cursor: 'pointer', padding: '6px', borderRadius: '4px',
              }}
            >
              <MdClose size={22} />
            </button>
            <div style={{ paddingTop: '50px' }}>
              <Sidebar onNavigate={() => setOpenMenu(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar