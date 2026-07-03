export default function TradesTable({ trades }) {
  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th className="th-cell">ID</th>
            <th className="th-cell">Asset Symbol</th>
            <th className="th-cell">Execution Side</th>
            <th className="th-cell">Volume Size</th>
            <th className="th-cell">Unit Value</th>
            <th className="th-cell">Capture Frame</th>
          </tr>
        </thead>
        <tbody>
          {trades.length === 0 ? (
            <tr>
              <td colSpan="6" className="td-cell no-data-msg">
                No execution records detected. Send a payload to route `/webhook` to seed data grid.
              </td>
            </tr>
          ) : (
            trades.map((item) => (
              <tr key={item.id} className="tr-row">
                <td className="td-cell" style={{ color: 'var(--text-muted)' }}>#{item.id}</td>
                <td className="td-cell"><span className="symbol-txt">{item.symbol}</span></td>
                <td className="td-cell">
                  <span className={`side-badge ${item.side.toLowerCase()}`}>
                    {item.side}
                  </span>
                </td>
                <td className="td-cell">{item.quantity}</td>
                <td className="td-cell" style={{ fontWeight: '500' }}>
                  ${parseFloat(item.price).toFixed(2)}
                </td>
                <td className="td-cell" style={{ color: 'var(--text-muted)' }}>
                  {new Date(item.created_at).toLocaleTimeString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}