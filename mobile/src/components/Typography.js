import React from 'react';
import { Text, StyleSheet } from 'react-native';

export const Heading = ({ children, style }) => (
    <Text style={[styles.heading, style]}>{children}</Text>
);

export const Subheading = ({ children, style }) => (
    <Text style={[styles.subheading, style]}>{children}</Text>
);

export const BodyText = ({ children, style }) => (
    <Text style={[styles.body, style]}>{children}</Text>
);

export const Caption = ({ children, style }) => (
    <Text style={[styles.caption, style]}>{children}</Text>
);

const styles = StyleSheet.create({
    heading: {
        color: '#f8fafc',
        fontSize: 24,
        fontWeight: 'bold',
        letterSpacing: -0.5,
    },
    subheading: {
        color: '#94a3b8',
        fontSize: 16,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    body: {
        color: '#cbd5e1',
        fontSize: 15,
        lineHeight: 22,
    },
    caption: {
        color: '#64748b',
        fontSize: 12,
    }
});
