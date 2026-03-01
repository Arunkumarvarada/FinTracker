import { useState, useEffect } from 'react';
import { fetchTransactions, createTransaction, deleteTransaction } from '../services/api';
import { PlusCircle, Trash2, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [formData, setFormData] = useState({ type: 'expense', category: '', amount: '', date: new Date().toISOString().split('T')[0], description: '' });

    useEffect(() => {
        loadTransactions();
    }, []);

    const loadTransactions = async () => {
        const data = await fetchTransactions();
        // Sort newest first
        setTransactions(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createTransaction({
            ...formData,
            amount: parseFloat(formData.amount)
        });
        setFormData({ type: 'expense', category: '', amount: '', date: new Date().toISOString().split('T')[0], description: '' });
        loadTransactions();
    };

    const handleDelete = async (id) => {
        await deleteTransaction(id);
        loadTransactions();
    }

    return (
        <div className="transactions-page" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

            <div className="glass-panel add-transaction">
                <h3 style={{ marginBottom: '1.5rem' }}>Add New Transaction</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <label style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                            <input type="radio" name="type" value="expense" checked={formData.type === 'expense'} onChange={(e) => setFormData({ ...formData, type: e.target.value })} />
                            Expense
                        </label>
                        <label style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                            <input type="radio" name="type" value="income" checked={formData.type === 'income'} onChange={(e) => setFormData({ ...formData, type: e.target.value })} />
                            Income
                        </label>
                    </div>

                    <input
                        type="number"
                        placeholder="Amount"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        required
                        step="0.01"
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                    />

                    <input
                        type="text"
                        placeholder="Category (e.g., Groceries, Salary)"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                    />

                    <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white', colorScheme: 'dark' }}
                    />

                    <input
                        type="text"
                        placeholder="Description (Optional)"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                    />

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.1rem' }}>
                        <PlusCircle size={20} />
                        Add Transaction
                    </button>
                </form>
            </div>

            <div className="glass-panel list-transactions">
                <h3 style={{ marginBottom: '1.5rem' }}>Recent History</h3>

                {transactions.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)' }}>No transactions found.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {transactions.map(tx => (
                            <div key={tx.id} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                background: 'rgba(255,255,255,0.02)',
                                borderRadius: '8px',
                                borderLeft: `4px solid ${tx.type === 'income' ? 'var(--accent-green)' : 'var(--accent-red)'}`
                            }}>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.25rem' }}>{tx.category}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{tx.date} {tx.description && <span style={{ opacity: 0.7 }}>• {tx.description}</span>}</div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div style={{
                                        fontWeight: '700',
                                        fontSize: '1.2rem',
                                        color: tx.type === 'income' ? 'var(--accent-green)' : 'var(--text-primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem'
                                    }}>
                                        {tx.type === 'income' ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} color="var(--accent-red)" />}
                                        ${parseFloat(tx.amount).toFixed(2)}
                                    </div>
                                    <button onClick={() => handleDelete(tx.id)} style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '8px', border: 'none', color: 'var(--accent-red)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}
