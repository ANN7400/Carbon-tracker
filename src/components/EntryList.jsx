import { ACTIVITY_TYPES } from '../lib/carbonEngine'

export default function EntryList({ entries, onDelete }) {
  if (entries.length === 0) {
    return (
      <div className="entry-list-empty">
        <p>Nothing logged yet today. Add your first entry to start the ledger.</p>
      </div>
    )
  }

  return (
    <ul className="entry-list">
      {entries.map((entry) => {
        const activity = ACTIVITY_TYPES[entry.activity_type]
        return (
          <li key={entry.id} className="entry-row">
            <div className="entry-row-main">
              <span className="entry-label">{activity?.label || entry.activity_type}</span>
              <span className="entry-amount">
                {entry.amount} {activity?.unit}
              </span>
            </div>
            <div className="entry-row-side">
              <span className="entry-co2">{entry.co2_kg.toFixed(2)} kg</span>
              <button
                className="entry-delete"
                onClick={() => onDelete(entry.id)}
                aria-label={`Delete ${activity?.label} entry`}
              >
                ×
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
