import { DAILY_BENCHMARK_KG } from '../lib/carbonEngine'

export default function TodayMeter({ totalKg }) {
  const pct = Math.min((totalKg / (DAILY_BENCHMARK_KG * 2)) * 100, 100)
  const status =
    totalKg <= DAILY_BENCHMARK_KG * 0.7
      ? 'low'
      : totalKg <= DAILY_BENCHMARK_KG * 1.2
        ? 'mid'
        : 'high'

  const statusCopy = {
    low: 'Below the daily average — good pace.',
    mid: 'Close to the daily average.',
    high: 'Above the daily average today.',
  }

  return (
    <div className="meter-block">
      <div className="meter-top">
        <span className="meter-eyebrow">Today's total</span>
        <span className="meter-value">
          {totalKg.toFixed(2)} <span className="meter-unit">kg CO₂e</span>
        </span>
      </div>

      <div className={`meter-track meter-track--${status}`}>
        <div className="meter-fill" style={{ width: `${pct}%` }} />
        <div
          className="meter-benchmark"
          style={{ left: `${(DAILY_BENCHMARK_KG / (DAILY_BENCHMARK_KG * 2)) * 100}%` }}
          title={`India daily average: ${DAILY_BENCHMARK_KG} kg`}
        />
      </div>

      <p className={`meter-status meter-status--${status}`}>{statusCopy[status]}</p>
    </div>
  )
}
