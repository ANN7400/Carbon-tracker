import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import { DAILY_BENCHMARK_KG } from '../lib/carbonEngine'

export default function TrendChart({ weeklyData }) {
  const formatted = weeklyData.map((d) => ({
    ...d,
    dayLabel: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
  }))

  return (
    <div className="trend-block">
      <h2 className="section-heading">Last 7 days</h2>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={formatted} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E3DECE" vertical={false} />
            <XAxis
              dataKey="dayLabel"
              tick={{ fontSize: 12, fill: '#8C8775', fontFamily: 'Inter, sans-serif' }}
              axisLine={{ stroke: '#D9D3C0' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#8C8775', fontFamily: 'Inter, sans-serif' }}
              axisLine={false}
              tickLine={false}
              width={36}
            />
            <ReferenceLine
              y={DAILY_BENCHMARK_KG}
              stroke="#A8472E"
              strokeDasharray="4 4"
              strokeWidth={1.5}
            />
            <Tooltip
              cursor={{ fill: 'rgba(61,90,61,0.08)' }}
              contentStyle={{
                background: '#1C1B17',
                border: 'none',
                borderRadius: 8,
                color: '#F7F4ED',
                fontFamily: 'Inter, sans-serif',
                fontSize: 13,
              }}
              formatter={(value) => [`${value.toFixed(2)} kg`, 'CO₂e']}
            />
            <Bar dataKey="total" fill="#3D5A3D" radius={[4, 4, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="chart-caption">
        Dashed line marks the {DAILY_BENCHMARK_KG} kg daily average.
      </p>
    </div>
  )
}
