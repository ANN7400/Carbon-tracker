const CATEGORY_META = {
  transport: { label: 'Transport', color: '#3D5A3D' },
  food: { label: 'Food', color: '#A8472E' },
  energy: { label: 'Energy', color: '#8C8775' },
}

function getTip(totals) {
  const entries = Object.entries(totals)
  if (entries.every(([, v]) => v === 0)) {
    return 'Log a few activities to see where your footprint comes from.'
  }
  const [topCategory] = entries.sort((a, b) => b[1] - a[1])[0]

  const tips = {
    transport: 'Transport is your biggest contributor — swapping one car trip a week for a bus or bike noticeably cuts this.',
    food: 'Food is your biggest contributor — one extra vegetarian meal a day adds up to real savings over a month.',
    energy: 'Energy use is your biggest contributor — small things like unplugging idle devices add up.',
  }
  return tips[topCategory]
}

export default function CategoryBreakdown({ totals }) {
  const total = Object.values(totals).reduce((a, b) => a + b, 0)

  return (
    <div className="category-block">
      <h2 className="section-heading">Today by category</h2>

      {total === 0 ? (
        <p className="category-empty">No entries yet today.</p>
      ) : (
        <div className="category-bars">
          {Object.entries(totals).map(([key, value]) => {
            const meta = CATEGORY_META[key]
            const pct = total > 0 ? (value / total) * 100 : 0
            return (
              <div className="category-row" key={key}>
                <div className="category-row-label">
                  <span>{meta.label}</span>
                  <span>{value.toFixed(2)} kg</span>
                </div>
                <div className="category-row-track">
                  <div
                    className="category-row-fill"
                    style={{ width: `${pct}%`, background: meta.color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}

      <p className="category-tip">{getTip(totals)}</p>
    </div>
  )
}
