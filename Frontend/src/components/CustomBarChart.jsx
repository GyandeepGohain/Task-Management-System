import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'

const COLORS = ['#f39c12', '#2980b9', '#27ae60']

const CustomBarChart = ({ data }) => {
  const CustomToolTip = ({ active, payload }) => {
    if (active && payload?.length) {
      return (
        <div style={{
          backgroundColor: 'white', padding: '10px 14px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          borderRadius: '8px', border: '1px solid #e0e0e0',
        }}>
          <p style={{ fontSize: '12px', fontWeight: 'bold',
            color: '#6c3ebf', margin: '0 0 4px' }}>
            {payload[0].payload.status}
          </p>
          <p style={{ margin: 0, fontSize: '13px', color: '#555' }}>
            Tasks: <strong>{payload[0].value}</strong>
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid stroke="none" />
        <XAxis dataKey="status" tick={{ fill: '#555', fontSize: 12 }} stroke="none" />
        <YAxis tick={{ fill: '#555', fontSize: 12 }} stroke="none" />
        <Tooltip content={<CustomToolTip />} cursor={{ fill: 'transparent' }} />
        <Bar dataKey="count" radius={[10, 10, 0, 0]}>
          {data?.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
export default CustomBarChart