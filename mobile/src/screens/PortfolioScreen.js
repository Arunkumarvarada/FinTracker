import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { PlusCircle, Trash2, TrendingUp, Upload } from 'lucide-react-native';
import * as DocumentPicker from 'expo-document-picker';
import { fetchAssets, createAsset, deleteAsset, uploadPortfolio } from '../services/api';
import { Card } from '../components/Card';
import { Heading, Subheading, BodyText, Caption } from '../components/Typography';
import { Input, Button } from '../components/FormElements';

export default function PortfolioScreen() {
    const [assets, setAssets] = useState([]);
    const [formData, setFormData] = useState({ name: '', symbol: '', type: 'stock', value: '', quantity: '' });
    const [refreshing, setRefreshing] = useState(false);
    const [uploading, setUploading] = useState(false);

    const loadData = async () => {
        const data = await fetchAssets();
        setAssets(data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        loadData().then(() => setRefreshing(false));
    }, []);

    const handleSubmit = async () => {
        if (!formData.name || !formData.value) return;
        await createAsset({
            ...formData,
            value: parseFloat(formData.value),
            quantity: formData.quantity ? parseFloat(formData.quantity) : 1
        });
        setFormData({ name: '', symbol: '', type: 'stock', value: '', quantity: '' });
        loadData();
    };

    const handleDelete = async (id) => {
        await deleteAsset(id);
        loadData();
    };

    const handleImport = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: ['text/comma-separated-values', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
                copyToCacheDirectory: true
            });

            if (result.canceled) return;

            const file = result.assets[0];
            setUploading(true);

            await uploadPortfolio(file.uri, file.name, file.mimeType);

            Alert.alert('Success', 'Portfolio imported successfully');
            loadData();
        } catch (error) {
            console.error('Import error:', error);
            Alert.alert('Error', error.response?.data?.detail || 'Failed to import portfolio');
        } finally {
            setUploading(false);
        }
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        >
            <Card variant="glass" style={styles.formCard}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <Heading style={{ fontSize: 20, marginBottom: 0 }}>Add New Asset</Heading>
                    <TouchableOpacity onPress={handleImport} disabled={uploading} style={styles.importButton}>
                        <Upload size={16} color="#8b5cf6" />
                        <Caption style={{ color: '#8b5cf6', fontWeight: 'bold' }}>{uploading ? 'Importing...' : 'Import CSV/XL'}</Caption>
                    </TouchableOpacity>
                </View>

                <Input
                    label="Asset Name"
                    placeholder="e.g., Apple, Bitcoin"
                    value={formData.name}
                    onChangeText={(text) => setFormData({ ...formData, name: text })}
                />
                <View style={{ flexDirection: 'row', gap: 15 }}>
                    <View style={{ flex: 1 }}>
                        <Input
                            label="Symbol"
                            placeholder="AAPL"
                            value={formData.symbol}
                            onChangeText={(text) => setFormData({ ...formData, symbol: text })}
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Input
                            label="Type"
                            placeholder="stock, crypto"
                            value={formData.type}
                            onChangeText={(text) => setFormData({ ...formData, type: text })}
                        />
                    </View>
                </View>
                <View style={{ flexDirection: 'row', gap: 15 }}>
                    <View style={{ flex: 1 }}>
                        <Input
                            label="Value (₹)"
                            placeholder="0.00"
                            keyboardType="numeric"
                            value={formData.value}
                            onChangeText={(text) => setFormData({ ...formData, value: text })}
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Input
                            label="Quantity"
                            placeholder="1.0"
                            keyboardType="numeric"
                            value={formData.quantity}
                            onChangeText={(text) => setFormData({ ...formData, quantity: text })}
                        />
                    </View>
                </View>

                <Button
                    title="Add Asset"
                    onPress={handleSubmit}
                    icon={PlusCircle}
                    variant="secondary"
                    style={{ marginTop: 10 }}
                />
            </Card>

            <View style={styles.historySection}>
                <Heading style={{ fontSize: 18, marginBottom: 15 }}>Your Holdings</Heading>
                {assets.length === 0 ? (
                    <BodyText style={styles.emptyText}>No assets found.</BodyText>
                ) : (
                    assets.map(asset => (
                        <Card key={asset.id} style={styles.assetCard}>
                            <View style={styles.assetHeader}>
                                <View style={styles.assetIcon}>
                                    <TrendingUp size={20} color="#8b5cf6" />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <BodyText style={styles.assetName}>{asset.name}</BodyText>
                                    <Caption style={styles.assetSymbol}>{asset.symbol ? `${asset.symbol} • ${asset.type}` : asset.type}</Caption>
                                </View>
                                <TouchableOpacity onPress={() => handleDelete(asset.id)} style={styles.deleteButton}>
                                    <Trash2 size={16} color="#ef4444" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.assetFooter}>
                                <View>
                                    <Caption>Position</Caption>
                                    <BodyText style={styles.assetQuantity}>{asset.quantity || 1} x ₹{parseFloat(asset.value).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</BodyText>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Caption>Total Value</Caption>
                                    <Heading style={styles.assetTotal}>
                                        ₹{(parseFloat(asset.value) * (asset.quantity || 1)).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                    </Heading>
                                </View>
                            </View>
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
    importButton: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(139, 92, 246, 0.1)', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(139, 92, 246, 0.2)' },
    historySection: {},
    emptyText: { textAlign: 'center', marginTop: 20, opacity: 0.5 },
    assetCard: { borderTopWidth: 4, borderTopColor: '#8b5cf6', padding: 15, marginBottom: 15 },
    assetHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 15 },
    assetIcon: { backgroundColor: 'rgba(139, 92, 246, 0.1)', padding: 10, borderRadius: 12 },
    assetName: { fontSize: 18, fontWeight: 'bold' },
    assetSymbol: { textTransform: 'uppercase', marginTop: 2 },
    deleteButton: { padding: 8, backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: 8 },
    assetFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.05)',
        paddingTop: 12,
        marginTop: 5
    },
    assetQuantity: { fontWeight: '500', marginTop: 2 },
    assetTotal: { fontSize: 22, marginTop: 2 }
});
