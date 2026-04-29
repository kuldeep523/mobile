import React, { useState, useEffect } from 'react';
import { StatusBar, View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../constants/colors';
import TabBar from '../components/TabBar';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ChatListScreen from '../screens/ChatListScreen';
import UserListScreen from '../screens/UserListScreen';
import ChatScreen from '../screens/ChatScreen';
import { Text } from 'react-native';
import { appNavigatorStyles } from '../styles/AppNavigator.styles';
import { Conversation } from '../types';

export default function AppNavigator() {
  const [isReady, setIsReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeTab, setActiveTab] = useState(0);
  const [activeChat, setActiveChat] = useState<Conversation | null>(null);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const value = await AsyncStorage.getItem('isLoggedIn');
        if (value === 'true') {
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error('Failed to check login status', error);
      } finally {
        setIsReady(true);
      }
    };
    checkLoginStatus();
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('isLoggedIn');
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('userData');
    } catch (error) {
      console.error('Failed to clear session', error);
    } finally {
      setActiveChat(null);
      setActiveTab(0);
      setIsLoggedIn(false);
    }
  };

  if (!isReady) {
    return (
      <View style={[appNavigatorStyles.root, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  // ── Not authenticated → Login or Register ──
  if (!isLoggedIn) {
    return (
      <>
        <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
        {authMode === 'login' ? (
          <LoginScreen
            onLoginSuccess={() => setIsLoggedIn(true)}
            onNavigateRegister={() => setAuthMode('register')}
          />
        ) : (
          <RegisterScreen
            onLoginSuccess={() => setIsLoggedIn(true)}
            onNavigateLogin={() => setAuthMode('login')}
          />
        )}
      </>
    );
  }

  // ── Inside a conversation → ChatScreen (full-screen, no tab bar) ──
  if (activeChat) {
    return (
      <>
        <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
        <ChatScreen
          conversation={activeChat}
          onBack={() => setActiveChat(null)}
        />
      </>
    );
  }

  // ── Main tabbed app ──
  return (
    <View style={appNavigatorStyles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      
      {activeTab === 0 ? (
        <ChatListScreen onOpenChat={setActiveChat} onLogout={handleLogout} />
      ) : activeTab === 2 ? (
        <UserListScreen onOpenChat={setActiveChat} />
      ) : (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: Colors.textDim }}>{activeTab === 1 ? 'Call history coming soon' : 'Settings coming soon'}</Text>
        </View>
      )}

      <TabBar activeIndex={activeTab} onPress={setActiveTab} />
    </View>
  );
}
