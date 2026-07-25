export default function BalanceSummary({ balances }) {
  if (!balances) return null

  const netEntries = Object.entries(balances.net_balances || {})
  const settlements = balances.settlements || []

  return (
    <div className="card">
      <h2>Balances</h2>

      <h3>Net Balances</h3>
      {netEntries.length === 0 ? (
        <p>No balances yet.</p>
      ) : (
        <div className="net-balances">
          {netEntries.map(([name, balance]) => (
            <div className="balance-row" key={name}>
              <span>{name}</span>
              <span className={balance >= 0 ? 'positive' : 'negative'}>
                {balance >= 0 ? `is owed ${balance.toFixed(2)}` : `owes ${Math.abs(balance).toFixed(2)}`}
              </span>
            </div>
          ))}
        </div>
      )}

      <h3>Settlements</h3>
      {settlements.length === 0 ? (
        <p>Everyone is settled up.</p>
      ) : (
        <div className="settlements">
          {settlements.map((s, i) => (
            <div className="balance-row" key={i}>
              <span className="settle">{s.from} owes {s.to}</span>
              <span>{s.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
