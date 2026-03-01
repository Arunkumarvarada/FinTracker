import { useState, useEffect } from 'react';
import { fetchAssets, createAsset, deleteAsset } from '../services/api';
import { PlusCircle, Trash2, TrendingUp, Coins, Home, CircleDollarSign, Fingerprint } from 'lucide-react';

export default function Portfolio() {
    const [assets, setAssets] = useState([]);
    const [formData, setFormData] = useState({ name: '', symbol: '', type: 'stock', value: '', quantity: '' });

    useEffect(() => {
        loadAssets();
    }, []);

    const loadAssets = async () => {
        const data = await fetchAssets();
        setAssets(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createAsset({
            ...formData,
            value: parseFloat(formData.value),
            quantity: formData.quantity ? parseFloat(formData.quantity) : 1
        });
        setFormData({ name: '', symbol: '', type: 'stock', value: '', quantity: '' });
        loadAssets();
    };

    const handleDelete = async (id) => {
        await deleteAsset(id);
        loadAssets();
    }

    const assetTypes = ['stock', 'crypto', 'cash', 'real estate', 'other'];

    const getAssetIcon = (type) => {
        switch (type) {
            case 'stock': return <TrendingUp size={24} color="#3b82f6" />;
            case 'crypto': return <Coins size={24} color="#8b5cf6" />;
            case 'cash': return <CircleDollarSign size={24} color="#10b981" />;
            case 'real estate': return <Home size={24} color="#f59e0b" />;
            default: return <Fingerprint size={24} color="#ec4899" />;
        }
    }

    return (
        <div className="portfolio-page" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>

            <div className="glass-panel add-asset">
                <h3 style={{ marginBottom: '1.5rem' }}>Add New Asset</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    <input
                        type="text"
                        placeholder="Asset Name (e.g., Apple, Bitcoin, Savings)"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                    />

                    <input
                        type="text"
                        placeholder="Symbol/Ticker (Optional)"
                        value={formData.symbol}
                        onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                    />

                    <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                    >
                        {assetTypes.map(type => <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>)}
                    </select>

                    <input
                        type="number"
                        placeholder="Current Value (per unit)"
                        value={formData.value}
                        onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                        required
                        step="0.01"
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                    />

                    <input
                        type="number"
                        placeholder="Quantity (Default: 1)"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        step="0.0001"
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                    />

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.1rem' }}>
                        <PlusCircle size={20} />
                        Add Asset
                    </button>
                </form>
            </div>

            <div className="glass-panel list-assets">
                <h3 style={{ marginBottom: '1.5rem' }}>Your Holdings</h3>

                {assets.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)' }}>No assets found in your portfolio.</p>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                        {assets.map(asset => (
                            <div key={asset.id} style={{
                                display: 'flex',
                                flexDirection: 'column',
                                padding: '1.5rem',
                                background: 'rgba(255,255,255,0.02)',
                                borderRadius: '16px',
                                borderTop: `4px solid var(--accent-blue)`,
                                position: 'relative',
                                cursor: 'default',
                                transition: 'transform 0.2s',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                            }} className="asset-card">
                                <button onClick={() => handleDelete(asset.id)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(239, 68, 68, 0.1)', padding: '0.4rem', borderRadius: '8px', border: 'none', color: 'var(--accent-red)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                                    <Trash2 size={14} />
                                </button>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '12px' }}>
                                        {getAssetIcon(asset.type)}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: '700', fontSize: '1.15rem', color: 'var(--text-primary)' }}>{asset.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{asset.symbol ? `${asset.symbol} • ${asset.type}` : asset.type}</div>
                                    </div>
                                </div>

                                <div style={{ marginTop: 'auto' }}>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                        {asset.quantity || 1} x ${parseFloat(asset.value).toFixed(2)}
                                    </div>
                                    <div style={{ fontWeight: '700', fontSize: '1.25rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>
                                        ${(parseFloat(asset.value) * (asset.quantity || 1)).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}
