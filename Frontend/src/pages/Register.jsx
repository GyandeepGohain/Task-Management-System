import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'

const Register = () => {
  const { register, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', role: 'employee',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleNameChange = (e) => {
    const val = e.target.value
    if (/\d/.test(val)) {
      toast.error('Name cannot contain numbers')
      return
    }
    setForm({ ...form, name: val })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      toast.error('Please fill all fields')
      return
    }
    if (/\d/.test(form.name)) {
      toast.error('Name cannot contain numbers')
      return
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    const result = await register(form.name, form.email, form.password, form.role)
    if (result.success) {
      toast.success('Account created! Please login.')
      navigate('/login')
    } else {
      toast.error(result.message)
    }
  }

  const inputStyle = {
    width: '100%', padding: '12px 14px', borderRadius: '6px',
    border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box',
  }

  const labelStyle = {
    display: 'block', marginBottom: '6px',
    fontWeight: 'bold', color: '#2c3e50', fontSize: '14px',
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundImage: 'url(https://i.pinimg.com/474x/c8/f7/bd/c8f7bdd3e52c315dafb9641f92672498.jpg)',
      backgroundSize: 'cover', backgroundPosition: 'center',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', position: 'relative',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
      }} />

      <div style={{
        position: 'relative', zIndex: 1,
        backgroundColor: 'rgba(255,255,255,0.97)',
        padding: '40px', borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        width: '100%', maxWidth: '420px', margin: '0 16px',
      }}>
        <h1 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '8px' }}>
          📋 Create Account
        </h1>
        <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '32px' }}>
          Join Task Manager
        </p>

        <form onSubmit={handleSubmit}>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={handleNameChange}
              placeholder="Enter your name"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Enter your email"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Min 6 characters"
                style={{ ...inputStyle, paddingRight: '44px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: '12px', top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none', border: 'none',
                  cursor: 'pointer', fontSize: '18px',
                  color: '#7f8c8d', padding: 0, lineHeight: 1,
                }}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Re-enter your password"
                style={{
                  ...inputStyle,
                  paddingRight: '44px',
                  borderColor: form.confirmPassword
                    ? form.password === form.confirmPassword ? '#27ae60' : '#e74c3c'
                    : '#ddd',
                }}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{
                  position: 'absolute', right: '12px', top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none', border: 'none',
                  cursor: 'pointer', fontSize: '18px',
                  color: '#7f8c8d', padding: 0, lineHeight: 1,
                }}
              >
                {showConfirmPassword ? '🙈' : '👁️'}
              </button>
            </div>

            {form.confirmPassword.length > 0 && (
              <p style={{
                margin: '6px 0 0', fontSize: '12px',
                color: form.password === form.confirmPassword ? '#27ae60' : '#e74c3c',
              }}>
                {form.password === form.confirmPassword
                  ? '✅ Passwords match'
                  : '❌ Passwords do not match'}
              </p>
            )}
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label style={labelStyle}>Role</label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              style={inputStyle}
            >
              <option value="employee">Employee</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '13px',
              backgroundColor: '#27ae60', color: 'white',
              border: 'none', borderRadius: '6px',
              fontSize: '15px', fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px',
          color: '#7f8c8d', fontSize: '14px' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#2980b9', fontWeight: 'bold' }}>
            Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register