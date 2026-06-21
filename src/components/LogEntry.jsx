import { useState } from 'react'
import { ACTIVITY_TYPES, PRESETS, calculateEmission } from '../lib/carbonEngine'

export default function LogEntry({ onAdd }) {
  const [activityType, setActivityType] = useState('car_km')
  const [amount, setAmount] = useState('')

  function handlePresetClick(preset) {
    onAdd({
      activity_type: preset.activityType,
      amount: preset.amount,
      co2_kg: calculateEmission(preset.activityType, preset.amount),
    })
  }

  function handleManualSubmit(e) {
    e.preventDefault()
    const numAmount = parseFloat(amount)
    if (!numAmount || numAmount <= 0) return

    onAdd({
      activity_type: activityType,
      amount: numAmount,
      co2_kg: calculateEmission(activityType, numAmount),
    })
    setAmount('')
  }

  return (
    <div className="log-block">
      <h2 className="section-heading">Quick add</h2>
      <div className="preset-row">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            className="preset-stamp"
            onClick={() => handlePresetClick(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <h2 className="section-heading section-heading--spaced">Manual entry</h2>
      <form className="manual-form" onSubmit={handleManualSubmit}>
        <select value={activityType} onChange={(e) => setActivityType(e.target.value)}>
          {Object.entries(ACTIVITY_TYPES).map(([key, activity]) => (
            <option key={key} value={key}>
              {activity.label} ({activity.unit})
            </option>
          ))}
        </select>
        <input
          type="number"
          step="0.1"
          min="0"
          placeholder={`Amount in ${ACTIVITY_TYPES[activityType].unit}`}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add entry</button>
      </form>
    </div>
  )
}
