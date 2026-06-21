import { useEffect, useState, useCallback } from 'react'
import { supabase } from './lib/supabaseClient'
import { dailyTotal, categoryTotals } from './lib/carbonEngine'
import Auth from './components/Auth'
import TodayMeter from './components/TodayMeter'
import LogEntry from './components/LogEntry'
import EntryList from './components/EntryList'
import TrendChart from './components/TrendChart'
import CategoryBreakdown from './components/CategoryBreakdown'
import './App.css'

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

function last7Days() {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().slice(0, 10))
  }
  return days
}

export default function App() {
  const [session, setSession] = useState(null)
  const [loadingSession, setLoadingSession] = useState(true)
  const [todayEntries, setTodayEntries] = useState([])
  const [weeklyData, setWeeklyData] = useState([])
  const [loadingEntries, setLoadingEntries] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoadingSession(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const fetchData = useCallback(async () => {
    if (!session) return
    setLoadingEntries(true)

    const days = last7Days()
    const { data, error } = await supabase
      .from('entries')
      .select('*')
      .eq('user_id', session.user.id)
      .gte('entry_date', days[0])
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Error fetching entries:', error.message)
      setLoadingEntries(false)
      return
    }

    const today = todayISO()
    setTodayEntries(data.filter((e) => e.entry_date === today))

    const grouped = days.map((date) => ({
      date,
      total: dailyTotal(data.filter((e) => e.entry_date === date)),
    }))
    setWeeklyData(grouped)
    setLoadingEntries(false)
  }, [session])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  async function handleAddEntry(entry) {
    if (!session) return
    const { error } = await supabase.from('entries').insert({
      user_id: session.user.id,
      activity_type: entry.activity_type,
      amount: entry.amount,
      co2_kg: entry.co2_kg,
      entry_date: todayISO(),
    })
    if (error) {
      console.error('Error adding entry:', error.message)
      return
    }
    fetchData()
  }

  async function handleDeleteEntry(id) {
    const { error } = await supabase.from('entries').delete().eq('id', id)
    if (error) {
      console.error('Error deleting entry:', error.message)
      return
    }
    fetchData()
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
  }

  if (loadingSession) {
    return <div className="loading-screen">Loading…</div>
  }

  if (!session) {
    return <Auth />
  }

  const totals = categoryTotals(todayEntries)
  const total = dailyTotal(todayEntries)

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-mark">CO₂</span>
        <h1 className="app-title">Daily Ledger</h1>
        <div className="app-header-right">
          <span className="app-email">{session.user.email}</span>
          <button className="sign-out-btn" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </header>

      <main className="app-main">
        <section className="panel panel--meter">
          <TodayMeter totalKg={total} />
        </section>

        <div className="panel-grid">
          <section className="panel">
            <LogEntry onAdd={handleAddEntry} />
          </section>

          <section className="panel">
            <h2 className="section-heading">Today's entries</h2>
            {loadingEntries ? (
              <p className="loading-text">Loading…</p>
            ) : (
              <EntryList entries={todayEntries} onDelete={handleDeleteEntry} />
            )}
          </section>
        </div>

        <div className="panel-grid">
          <section className="panel">
            <TrendChart weeklyData={weeklyData} />
          </section>

          <section className="panel">
            <CategoryBreakdown totals={totals} />
          </section>
        </div>
      </main>
    </div>
  )
}
