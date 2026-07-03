import { useState, useEffect } from 'react';
import Header from './components/Header';
import Metrics from './components/Metrics';
import TradesTable from './components/TradesTable';
import './App.css';

function App() {
  const [trades, setTrades] = useState([]);
  const [error, setError] = useState(null);

  const fetchTrades = async () => {
    try {
      const response = await fetch('http://localhost:5000/trades');
      if (!response.ok) throw new Error('API server communication link failed');
      const data = await response.json();
      setTrades(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchTrades();
    const networkIntervalRef = setInterval(fetchTrades, 3000);
    return () => clearInterval(networkIntervalRef);
  }, []);

  const buyCount = trades.filter(t => t.side === 'BUY').length;
  const sellCount = trades.filter(t => t.side === 'SELL').length;
  
  const totalBuyCost = trades.filter(t => t.side === 'BUY').reduce((sum, t) => sum + (t.quantity * parseFloat(t.price)), 0);
  const totalSellRevenue = trades.filter(t => t.side === 'SELL').reduce((sum, t) => sum + (t.quantity * parseFloat(t.price)), 0);
  const totalPnL = totalSellRevenue - totalBuyCost;

  return (
    <div className="dashboard-container">
      <Header onRefresh={fetchTrades} />
      {error && <p className="error-message">Error Encountered: {error}</p>}
      <Metrics buyCount={buyCount} sellCount={sellCount} pnl={totalPnL} />
      <TradesTable trades={trades} />
    </div>
  );
}

export default App;