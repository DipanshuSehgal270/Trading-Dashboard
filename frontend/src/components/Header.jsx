export default function Header({ onRefresh }) {
  return (
    <header className="dashboard-header">
      <div className="title-area">
        <h1>Trading Dashboard Engine</h1>
        <div className="status-indicator">
          <div className="pulse-dot"></div>
          <span>Live Monitoring Active (3s Polling)</span>
        </div>
      </div>
      <button className="refresh-btn" onClick={onRefresh}>
        Force Sync
      </button>
    </header>
  );
}