import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LayoutDashboard, ReceiptText, PieChart } from 'lucide-react-native';

import DashboardScreen from './src/screens/DashboardScreen';
import TransactionsScreen from './src/screens/TransactionsScreen';
import PortfolioScreen from './src/screens/PortfolioScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconColor = focused ? '#3b82f6' : '#94a3b8';
            if (route.name === 'Dashboard') {
              return <LayoutDashboard size={size} color={iconColor} />;
            } else if (route.name === 'Transactions') {
              return <ReceiptText size={size} color={iconColor} />;
            } else if (route.name === 'Portfolio') {
              return <PieChart size={size} color={iconColor} />;
            }
          },
          tabBarActiveTintColor: '#3b82f6',
          tabBarInactiveTintColor: '#94a3b8',
          tabBarStyle: {
            backgroundColor: '#020617',
            borderTopColor: 'rgba(255,255,255,0.1)',
            paddingBottom: 5,
            paddingTop: 5,
            height: 60
          },
          headerStyle: {
            backgroundColor: '#020617',
            borderBottomColor: 'rgba(255,255,255,0.1)',
            borderBottomWidth: 1,
            shadowOpacity: 0
          },
          headerTintColor: '#f8fafc',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Transactions" component={TransactionsScreen} />
        <Tab.Screen name="Portfolio" component={PortfolioScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
