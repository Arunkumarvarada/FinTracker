import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { PlusCircle, Trash2, ArrowUpRight, ArrowDownRight, ShoppingCart, Coffee, Home, Zap, Heart, Briefcase, HelpCircle } from 'lucide-react-native';
import { fetchTransactions, createTransaction, deleteTransaction } from '../services/api';
import { Card } from '../components/Card';
import { Heading, Subheading, BodyText, Caption } from '../components/Typography';
import { Input, Button } from '../components/FormElements';

const CATEGORY_ICONS = {
    'Groceries': ShoppingCart,
    'Food': Coffee,
    'Rent': Home,
    'Utilities': Zap,
    'Health': Heart,
    'Salary': Briefcase,
    'Default': HelpCircle
};

export default function TransactionsScreen() {
    const [transactions, setTransactions] = useState([]);
    const [formData, setFormData] = useState({ amount: '', category: '', date: new Date().toISOString().split('T')[0], type: 'expense', description: '' });
    const [refreshing, setRefreshing] = useState(false);

    const loadData = async () => {
        const data = await fetchTransactions();
        setTransactions(data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        loadData().then(() => setRefreshing(false));
    }, []);

    const handleSubmit = async () => {
        if (!formData.amount || !formData.category) return;
        await createTransaction({ ...formData, amount: parseFloat(formData.amount) });
        setFormData({ amount: '', category: '', date: new Date().toISOString().split('T')[0], type: 'expense', description: '' });
        loadData();
    };

    const handleDelete = async (id) => {
        await deleteTransaction(id);
        loadData();
    };

    const getCategoryIcon = (category) => {
        const Icon = CATEGORY_ICONS[category] || CATEGORY_ICONS['Default'];
        return <Icon size={20} color="#94a3b8" />;
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        >
            <Card variant="glass" style={styles.formCard}>
                <Heading style={{ fontSize: 20, marginBottom: 20 }}>Add Transaction</Heading>

                <View style={styles.typeSelector}>
                    <TouchableOpacity
                        style={[styles.typeButton, formData.type === 'expense' && styles.typeButtonActiveExpense]}
                        onPress={() => setFormData({ ...formData, type: 'expense' })}>
                        <BodyText style={[styles.typeText, formData.type === 'expense' && { color: '#ef4444' }]}>Expense</BodyText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.typeButton, formData.type === 'income' && styles.typeButtonActiveIncome]}
                        onPress={() => setFormData({ ...formData, type: 'income' })}>
                        <BodyText style={[styles.typeText, formData.type === 'income' && { color: '#10b981' }]}>Income</BodyText>
                    </TouchableOpacity>
                </View>

                <Input
                    label="Amount (₹)"
                    placeholder="0.00"
                    keyboardType="numeric"
                    value={formData.amount}
                    onChangeText={(text) => setFormData({ ...formData, amount: text })}
                />
                <Input
                    label="Category"
                    placeholder="e.g., Groceries, Rent"
                    value={formData.category}
                    onChangeText={(text) => setFormData({ ...formData, category: text })}
                />
                <Input
                    label="Description (Optional)"
                    placeholder="What was this for?"
                    value={formData.description}
                    onChangeText={(text) => setFormData({ ...formData, description: text })}
                />

                <Button
                    title="Add Transaction"
                    onPress={handleSubmit}
                    icon={PlusCircle}
                    style={{ marginTop: 10 }}
                />
            </Card>

            <View style={styles.historySection}>
                <Heading style={{ fontSize: 18, marginBottom: 15 }}>Recent Activity</Heading>
                {transactions.length === 0 ? (
                    <BodyText style={styles.emptyText}>No transactions found.</BodyText>
                ) : (
                    transactions.map(tx => (
                        <Card key={tx.id} variant="glass" style={[styles.txCard, tx.type === 'income' ? styles.txCardIncome : styles.txCardExpense]}>
                            <View style={styles.iconContainer}>
                                {getCategoryIcon(tx.category)}
                            </View>

                            <View style={{ flex: 1 }}>
                                <BodyText style={styles.txCategory}>{tx.category}</BodyText>
                                <Caption>{tx.date} {tx.description ? `• ${tx.description}` : ''}</Caption>
                            </View>

                            <View style={styles.txAmountContainer}>
                                {tx.type === 'income' ? <ArrowUpRight size={16} color="#10b981" /> : <ArrowDownRight size={16} color="#ef4444" />}
                                <BodyText style={[styles.txAmount, tx.type === 'income' ? { color: '#10b981' } : { color: '#f8fafc' }]}>
                                    ₹{parseFloat(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </BodyText>
                            </View>

                            <TouchableOpacity onPress={() => handleDelete(tx.id)} style={styles.deleteButton}>
                                <Trash2 size={16} color="#ef4444" />
                            </TouchableOpacity>
                        </Card>
                    ))
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#020617' },
    contentContainer: { padding: 20, paddingBottom: 40 },
    formCard: { marginBottom: 30 },
    typeSelector: { flexDirection: 'row', backgroundColor: 'rgba(15, 23, 42, 0.8)', borderRadius: 12, padding: 4, marginBottom: 20 },
    typeButton: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 10 },
    typeButtonActiveExpense: { backgroundColor: 'rgba(239, 68, 68, 0.1)' },
    typeButtonActiveIncome: { backgroundColor: 'rgba(16, 185, 129, 0.1)' },
    typeText: { fontWeight: 'bold' },
    historySection: {},
    emptyText: { textAlign: 'center', marginTop: 20, opacity: 0.5 },
    txCard: { flexDirection: 'row', alignItems: 'center', padding: 12, marginBottom: 12, borderLeftWidth: 4 },
    txCardIncome: { borderLeftColor: '#10b981' },
    txCardExpense: { borderLeftColor: '#ef4444' },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(148, 163, 184, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12
    },
    txCategory: { fontWeight: 'bold', marginBottom: 2 },
    txAmountContainer: { flexDirection: 'row', alignItems: 'center', gap: 4, marginRight: 10 },
    txAmount: { fontSize: 16, fontWeight: 'bold' },
    deleteButton: { padding: 8, backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: 8 }
});
