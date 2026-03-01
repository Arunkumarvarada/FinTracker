import { useState, useEffect } from 'react';
import { fetchTransactions, fetchAssets } from '../services/api';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { TrendingUp, TrendingDown } from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

export default function Dashboard() {
    const [transactions, setTransactions] = useState([]);
    const [assets, setAssets] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const txs = await fetchTransactions();
            const asts = await fetchAssets();
            setTransactions(txs);
            setAssets(asts);
        };
        loadData();
    }, []);

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const totalPortfolioValue = assets.reduce((sum, a) => sum + (parseFloat(a.value) * (a.quantity || 1)), 0);

    // Chart Data
    const incomeExpenseData = {
        labels: ['Total Income', 'Total Expenses'],
        datasets: [
            {
                label: 'Amount ($)',
                data: [totalIncome, totalExpense],
                backgroundColor: ['rgba(16, 185, 129, 0.9)', 'rgba(239, 68, 68, 0.9)'],
                borderColor: ['rgba(16, 185, 129, 1)', 'rgba(239, 68, 68, 1)'],
                borderWidth: 0,
                borderRadius: 6,
            },
        ],
    };

    const assetDistributionData = {
        labels: assets.map(a => a.name),
        datasets: [
            {
                data: assets.map(a => parseFloat(a.value) * (a.quantity || 1)),
                backgroundColor: [
                    'rgba(59, 130, 246, 0.9)',
                    'rgba(168, 85, 247, 0.9)',
                    'rgba(245, 158, 11, 0.9)',
                    'rgba(16, 185, 129, 0.9)',
                    'rgba(236, 72, 153, 0.9)'
                ],
                borderWidth: 2,
                borderColor: '#000000',
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                labels: { color: '#ededed', font: { family: 'Inter' } }
            }
        },
        scales: {
            y: { ticks: { color: '#a1a1aa' }, grid: { color: 'rgba(255,255,255,0.05)' } },
            x: { ticks: { color: '#a1a1aa' }, grid: { display: false } }
        }
    };

    const doughnutOptions = {
        responsive: true,
        plugins: {
            legend: { position: 'right', labels: { color: '#ededed', font: { family: 'Inter' } } }
        },
        cutout: '70%',
    }

    return (
        <div className="dashboard">
            <div className="summary-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.2 }}>
                        <img src="/icons/logo.png" alt="Wallet" style={{ width: '120px', height: '120px', objectFit: 'contain' }} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <img src="/icons/logo.png" alt="Wallet Info" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Balance</h3>
                    </div>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>${(totalIncome - totalExpense).toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
                </div>
                <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}>
                        <TrendingUp size={100} color="var(--accent-green)" />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <TrendingUp size={20} color="var(--accent-green)" />
                        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Monthly Income</h3>
                    </div>
                    <h2 style={{ fontSize: '2rem', color: 'var(--accent-green)', fontWeight: 600 }}>+${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
                </div>
                <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}>
                        <TrendingDown size={100} color="var(--accent-red)" />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <TrendingDown size={20} color="var(--accent-red)" />
                        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Monthly Expenses</h3>
                    </div>
                    <h2 style={{ fontSize: '2rem', color: 'var(--accent-red)', fontWeight: 600 }}>-${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
                </div>
            </div>

            <div className="summary-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)',
                    borderLeft: '4px solid #8b5cf6',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                            <img src="/icons/portfolio.png" alt="Portfolio Value" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                            <h3 style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Total Portfolio Value</h3>
                        </div>
                        <h2 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-primary)', textShadow: '0 2px 10px rgba(139,92,246,0.3)' }}>${totalPortfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
                    </div>
                </div>
            </div>

            <div className="charts-area" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="glass-panel">
                    <h3 style={{ marginBottom: '1rem' }}>Cash Flow</h3>
                    <Bar data={incomeExpenseData} options={chartOptions} />
                </div>
                <div className="glass-panel">
                    <h3 style={{ marginBottom: '1rem' }}>Asset Distribution</h3>
                    {assets.length > 0 ? (
                        <Doughnut data={assetDistributionData} options={doughnutOptions} />
                    ) : (
                        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem' }}>No assets to display yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
