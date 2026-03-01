import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Wallet, TrendingUp, TrendingDown, Circle } from 'lucide-react-native';
import { fetchTransactions, fetchAssets } from '../services/api';
import { Card } from '../components/Card';
import { Heading, Subheading, BodyText, Caption } from '../components/Typography';

export default function DashboardScreen() {
    const [transactions, setTransactions] = useState([]);
    const [assets, setAssets] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const loadData = async () => {
        const txs = await fetchTransactions();
        const asts = await fetchAssets();
        setTransactions(txs);
        setAssets(asts);
    };

    useEffect(() => {
        loadData();
    }, []);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        loadData().then(() => setRefreshing(false));
    }, []);

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const totalPortfolioValue = assets.reduce((sum, a) => sum + (parseFloat(a.value) * (a.quantity || 1)), 0);

    // Calculate category breakdown for expenses
    const categoryTotals = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + parseFloat(t.amount);
            return acc;
        }, {});

    const sortedCategories = Object.entries(categoryTotals)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5);

    const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        >
            <View style={styles.header}>
                <Caption>Welcome Back</Caption>
                <Heading>Financial Overview</Heading>
            </View>

            <Card variant="accent" style={styles.mainBalanceCard}>
                <View style={styles.cardHeader}>
                    <Wallet size={20} color="#3b82f6" />
                    <Subheading style={{ fontSize: 12 }}>Total Balance</Subheading>
                </View>
                <Heading style={styles.balanceText}>
                    ₹{(totalIncome - totalExpense).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </Heading>
            </Card>

            <View style={styles.row}>
                <Card variant="glass" style={styles.halfCard}>
                    <View style={styles.cardHeader}>
                        <TrendingUp size={16} color="#10b981" />
                        <Subheading style={{ fontSize: 10 }}>Income</Subheading>
                    </View>
                    <BodyText style={[styles.statValue, { color: '#10b981' }]}>
                        +₹{totalIncome.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </BodyText>
                </Card>

                <Card variant="glass" style={styles.halfCard}>
                    <View style={styles.cardHeader}>
                        <TrendingDown size={16} color="#ef4444" />
                        <Subheading style={{ fontSize: 10 }}>Expenses</Subheading>
                    </View>
                    <BodyText style={[styles.statValue, { color: '#ef4444' }]}>
                        -₹{totalExpense.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </BodyText>
                </Card>
            </View>

            <Card style={styles.portfolioCard}>
                <Subheading style={{ fontSize: 12, marginBottom: 8 }}>Portfolio Value</Subheading>
                <Heading style={styles.portfolioValue}>
                    ₹{totalPortfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </Heading>
            </Card>

            <View style={styles.sectionHeader}>
                <Heading style={{ fontSize: 18 }}>Spending Breakdown</Heading>
            </View>

            <Card variant="glass">
                {sortedCategories.length > 0 ? (
                    sortedCategories.map(([category, amount], index) => {
                        const percentage = ((amount / totalExpense) * 100).toFixed(1);
                        return (
                            <View key={category} style={styles.categoryRow}>
                                <View style={styles.categoryInfo}>
                                    <Circle size={10} color={COLORS[index % COLORS.length]} fill={COLORS[index % COLORS.length]} />
                                    <BodyText style={styles.categoryName}>{category}</BodyText>
                                </View>
                                <View style={styles.categoryAmount}>
                                    <BodyText style={{ fontWeight: '600' }}>₹{amount.toFixed(2)}</BodyText>
                                    <Caption style={{ marginLeft: 8 }}>{percentage}%</Caption>
                                </View>
                                <View style={styles.progressBarBg}>
                                    <View style={[styles.progressBarFill, { width: `${percentage}%`, backgroundColor: COLORS[index % COLORS.length] }]} />
                                </View>
                            </View>
                        );
                    })
                ) : (
                    <BodyText style={{ textAlign: 'center', opacity: 0.5 }}>No expenses logged yet</BodyText>
                )}
            </Card>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020617',
    },
    contentContainer: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        marginBottom: 20,
    },
    mainBalanceCard: {
        marginBottom: 20,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    balanceText: {
        fontSize: 36,
    },
    row: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 20,
    },
    halfCard: {
        flex: 1,
        marginBottom: 0,
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    portfolioCard: {
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        borderColor: 'rgba(139, 92, 246, 0.2)',
        marginBottom: 25,
    },
    portfolioValue: {
        fontSize: 28,
        color: '#f8fafc',
    },
    sectionHeader: {
        marginBottom: 15,
    },
    categoryRow: {
        marginBottom: 18,
    },
    categoryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    categoryName: {
        fontSize: 14,
        fontWeight: '500',
    },
    categoryAmount: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    }
});
