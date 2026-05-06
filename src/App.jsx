import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [salary, setSalary] = useState('')
  const [rent, setRent] = useState('')
  const [gas, setGas] = useState('')
  const [tuition, setTuition] = useState('')
  const [groceries, setGroceries] = useState('')
  const [others, setOthers] = useState('')

  const [tuitionTotal, setTuitionTotal] = useState('')
  const [tuitionPaid, setTuitionPaid] = useState('')
  const [tuitionFastWeeks, setTuitionFastWeeks] = useState('')
  const [tuitionLateWeeks, setTuitionLateWeeks] = useState('')

  const [cardTotal, setCardTotal] = useState('')
  const [cardPaid, setCardPaid] = useState('')
  const [cardFastWeeks, setCardFastWeeks] = useState('')
  const [cardLateWeeks, setCardLateWeeks] = useState('')

  const salaryValue = Number(salary) || 0
  const rentValue = Number(rent) || 0
  const gasValue = Number(gas) || 0
  const tuitionValue = Number(tuition) || 0
  const groceriesValue = Number(groceries) || 0
  const othersValue = Number(others) || 0

  const totalSpending = rentValue + gasValue + tuitionValue + groceriesValue + othersValue
  const balance = salaryValue - totalSpending

  const tuitionTotalValue = Number(tuitionTotal) || 0
  const tuitionPaidValue = Number(tuitionPaid) || 0
  const tuitionLeft = tuitionTotalValue - tuitionPaidValue
  const tuitionFastWeeklyAmount =
    Number(tuitionFastWeeks) > 0 ? tuitionLeft / Number(tuitionFastWeeks) : 0
  const tuitionLateWeeklyAmount =
    Number(tuitionLateWeeks) > 0 ? tuitionLeft / Number(tuitionLateWeeks) : 0

  const cardTotalValue = Number(cardTotal) || 0
  const cardPaidValue = Number(cardPaid) || 0
  const cardLeft = cardTotalValue - cardPaidValue
  const cardFastWeeklyAmount =
    Number(cardFastWeeks) > 0 ? cardLeft / Number(cardFastWeeks) : 0
  const cardLateWeeklyAmount =
    Number(cardLateWeeks) > 0 ? cardLeft / Number(cardLateWeeks) : 0

  return (
    <main className="app-shell">
      <div className="effects" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
      </div>

      <section className="dashboard-card">
        <div className="header">
          <div>
            <p className="eyebrow">Expense Dashboard</p>
            <h1>Future Budget View</h1>
            <p className="subtitle">Same values, cleaner futuristic layout.</p>
          </div>

          <div className={`balance-chip ${balance < 0 ? 'negative' : 'positive'}`}>
            {balance < 0 ? 'Over Budget' : 'Balance'}: ${balance.toFixed(2)}
          </div>
        </div>

        <div className="layout-grid">
          <div className="panel form-panel">
            <div className="input-grid">
              <label className="input-card input-card--wide">
                <span>Salary</span>
                <input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="0.00" />
              </label>

              <label className="input-card">
                <span>Rent</span>
                <input type="number" value={rent} onChange={(e) => setRent(e.target.value)} placeholder="0.00" />
              </label>

              <label className="input-card">
                <span>Gas</span>
                <input type="number" value={gas} onChange={(e) => setGas(e.target.value)} placeholder="0.00" />
              </label>

              <label className="input-card">
                <span>Tuition</span>
                <input type="number" value={tuition} onChange={(e) => setTuition(e.target.value)} placeholder="0.00" />
              </label>

              <label className="input-card">
                <span>Groceries</span>
                <input type="number" value={groceries} onChange={(e) => setGroceries(e.target.value)} placeholder="0.00" />
              </label>

              <label className="input-card">
                <span>Others</span>
                <input type="number" value={others} onChange={(e) => setOthers(e.target.value)} placeholder="0.00" />
              </label>
            </div>
          </div>

          <aside className="panel summary-panel">
            <div className="summary-box">
              <span>Salary</span>
              <strong>${salaryValue.toFixed(2)}</strong>
            </div>

            <div className="summary-box">
              <span>Total Spending</span>
              <strong>${totalSpending.toFixed(2)}</strong>
            </div>

            <div className={`summary-box ${balance < 0 ? 'negative' : 'positive'}`}>
              <span>Remaining</span>
              <strong>${balance.toFixed(2)}</strong>
            </div>
          </aside>
        </div>

        <div className="payoff-section">
          <h2>Payoff Tracker</h2>

          <div className="payoff-grid">
            <div className="payoff-card">
              <h3>Tuition</h3>

              <label className="input-card">
                <span>Total</span>
                <input type="number" value={tuitionTotal} onChange={(e) => setTuitionTotal(e.target.value)} placeholder="9000" />
              </label>

              <label className="input-card">
                <span>Paid</span>
                <input type="number" value={tuitionPaid} onChange={(e) => setTuitionPaid(e.target.value)} placeholder="900" />
              </label>

              <label className="input-card">
                <span>Fast Plan Weeks</span>
                <input type="number" value={tuitionFastWeeks} onChange={(e) => setTuitionFastWeeks(e.target.value)} placeholder="8" />
              </label>

              <label className="input-card">
                <span>Late Plan Weeks</span>
                <input type="number" value={tuitionLateWeeks} onChange={(e) => setTuitionLateWeeks(e.target.value)} placeholder="16" />
              </label>

              <table className="payment-table">
                <tbody>
                  <tr><th>Total</th><td>${tuitionTotalValue.toFixed(2)}</td></tr>
                  <tr><th>Paid</th><td>${tuitionPaidValue.toFixed(2)}</td></tr>
                  <tr><th>Left</th><td>${tuitionLeft.toFixed(2)}</td></tr>
                  <tr><th>Fast Weekly Needed</th><td>${tuitionFastWeeklyAmount.toFixed(2)}</td></tr>
                  <tr><th>Late Weekly Needed</th><td>${tuitionLateWeeklyAmount.toFixed(2)}</td></tr>
                </tbody>
              </table>
            </div>

            <div className="payoff-card">
              <h3>Card</h3>

              <label className="input-card">
                <span>Total</span>
                <input type="number" value={cardTotal} onChange={(e) => setCardTotal(e.target.value)} placeholder="1400" />
              </label>

              <label className="input-card">
                <span>Paid</span>
                <input type="number" value={cardPaid} onChange={(e) => setCardPaid(e.target.value)} placeholder="234" />
              </label>

              <label className="input-card">
                <span>Fast Plan Weeks</span>
                <input type="number" value={cardFastWeeks} onChange={(e) => setCardFastWeeks(e.target.value)} placeholder="4" />
              </label>

              <label className="input-card">
                <span>Late Plan Weeks</span>
                <input type="number" value={cardLateWeeks} onChange={(e) => setCardLateWeeks(e.target.value)} placeholder="8" />
              </label>

              <table className="payment-table">
                <tbody>
                  <tr><th>Total</th><td>${cardTotalValue.toFixed(2)}</td></tr>
                  <tr><th>Paid</th><td>${cardPaidValue.toFixed(2)}</td></tr>
                  <tr><th>Left</th><td>${cardLeft.toFixed(2)}</td></tr>
                  <tr><th>Fast Weekly Needed</th><td>${cardFastWeeklyAmount.toFixed(2)}</td></tr>
                  <tr><th>Late Weekly Needed</th><td>${cardLateWeeklyAmount.toFixed(2)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App