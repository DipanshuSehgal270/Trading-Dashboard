export default function Metrics({ buyCount, sellCount, pnl }) {
  const isProfitable = pnl >= 0;
  
  return (
    <div className="metrics-row">
      <div className="metric-card">
        <h3 className="card-title">Total BUY Volume</h3>
        <h2 className="card-value buy-text">{buyCount}</h2>
      </div>
      <div className="metric-card">
        <h3 className="card-title">Total SELL Volume</h3>
        <h2 className="card-value sell-text">{sellCount}</h2>
      </div>
      <div className="metric-card">
        <h3 className="card-title">Net Realized PnL</h3>
        <h2 className={`card-value ${isProfitable ? 'buy-text' : 'sell-text'}`}>
          {isProfitable ? '+' : ''}${pnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
      </div>
    </div>
  );
}