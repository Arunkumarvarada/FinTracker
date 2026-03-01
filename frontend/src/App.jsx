import { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Portfolio from './pages/Portfolio';


function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'portfolio':
        return <Portfolio />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <nav className="sidebar">
        <div className="logo">
          <img src="/icons/logo.png" alt="FinTrack Logo" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
          <h2>FinTrack</h2>
        </div>
        <ul className="nav-links">
          <li className={currentView === 'dashboard' ? 'active' : ''} onClick={() => setCurrentView('dashboard')}>
            <img src="/icons/dashboard.png" alt="Dashboard Icon" style={{ width: '24px', height: '24px', objectFit: 'contain', filter: currentView === 'dashboard' ? 'none' : 'grayscale(1) opacity(0.7)' }} />
            <span>Dashboard</span>
          </li>
          <li className={currentView === 'transactions' ? 'active' : ''} onClick={() => setCurrentView('transactions')}>
            <img src="/icons/transactions.png" alt="Transactions Icon" style={{ width: '24px', height: '24px', objectFit: 'contain', filter: currentView === 'transactions' ? 'none' : 'grayscale(1) opacity(0.7)' }} />
            <span>Transactions</span>
          </li>
          <li className={currentView === 'portfolio' ? 'active' : ''} onClick={() => setCurrentView('portfolio')}>
            <img src="/icons/portfolio.png" alt="Portfolio Icon" style={{ width: '24px', height: '24px', objectFit: 'contain', filter: currentView === 'portfolio' ? 'none' : 'grayscale(1) opacity(0.7)' }} />
            <span>Portfolio</span>
          </li>
        </ul>
      </nav>
      <main className="main-content">
        <header className="top-header">
          <h1>{currentView.charAt(0).toUpperCase() + currentView.slice(1)}</h1>
          <div className="user-profile">
            <div className="avatar">A</div>
          </div>
        </header>
        <div className="content-area">
          {renderView()}
        </div>
      </main>
    </div>
  );
}

export default App;
