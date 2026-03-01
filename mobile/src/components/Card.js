import React from 'react';
import { View, StyleSheet } from 'react-native';

export const Card = ({ children, style, variant = 'default' }) => {
    const variantStyles = {
        default: styles.defaultCard,
        glass: styles.glassCard,
        accent: styles.accentCard,
        outline: styles.outlineCard
    };

    return (
        <View style={[styles.baseCard, variantStyles[variant], style]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    baseCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    defaultCard: {
        backgroundColor: '#1e293b',
    },
    glassCard: {
        backgroundColor: 'rgba(30, 41, 59, 0.6)',
    },
    accentCard: {
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: 'rgba(59, 130, 246, 0.2)',
    },
    outlineCard: {
        backgroundColor: 'transparent',
        borderStyle: 'dashed',
        borderColor: 'rgba(148, 163, 184, 0.3)',
    }
});
