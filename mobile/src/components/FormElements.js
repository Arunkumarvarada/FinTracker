import React from 'react';
import { TextInput, TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export const Input = ({ label, ...props }) => (
    <View style={styles.inputContainer}>
        {label && <Text style={styles.label}>{label}</Text>}
        <TextInput
            style={styles.input}
            placeholderTextColor="#64748b"
            {...props}
        />
    </View>
);

export const Button = ({ title, onPress, icon: Icon, variant = 'primary', style }) => {
    const buttonStyles = [
        styles.buttonBase,
        variant === 'secondary' ? styles.buttonSecondary : styles.buttonPrimary,
        style
    ];

    return (
        <TouchableOpacity style={buttonStyles} onPress={onPress}>
            {Icon && <Icon size={20} color="#fff" style={styles.icon} />}
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        marginBottom: 15,
    },
    label: {
        color: '#94a3b8',
        fontSize: 14,
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        fontSize: 16,
    },
    buttonBase: {
        padding: 16,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    buttonPrimary: {
        backgroundColor: '#3b82f6',
    },
    buttonSecondary: {
        backgroundColor: '#8b5cf6',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    icon: {
        marginRight: 4,
    }
});
