import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginDynamic, loginStyles } from '../styles/LoginScreen.styles';
import Icon from 'react-native-vector-icons/FontAwesome';
import { loginUser } from '../services/authService';


interface Props {
  onLoginSuccess: () => void;
  onNavigateRegister: () => void;
}

export default function LoginScreen({ onLoginSuccess, onNavigateRegister }: Props) {
  const insets = useSafeAreaInsets();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [usernameFocused, setUserFocused] = useState(false);
  const [passwordFocused, setPassFocused] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }
    setLoading(true);
    try {
      const response = await loginUser({
        mobile: username.trim(),
        password,
      });
      // Persist session
      await AsyncStorage.setItem('isLoggedIn', 'true');
      await AsyncStorage.setItem('authToken', response.token);
      await AsyncStorage.setItem('userData', JSON.stringify(response.user));
      onLoginSuccess(); // ✅ move onLoginSuccess AFTER storage
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={loginStyles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View
        style={[
          loginStyles.gradient,
          { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
        ]}>

        {/* ── Brand ── */}
        <View style={loginStyles.logoWrap}>
          <Image source={require('../images/logo.png')} style={loginStyles.logoImage} />

        </View>
        {/* ── Card ── */}
        <View style={loginStyles.card}>

          {/* Error banner */}
          {error !== '' && (
            <View style={loginStyles.errorBanner}>
              <Icon name="warning" size={20} color="#d62828" style={loginStyles.errorIcon} />
              <Text style={loginStyles.errorText}>{error}</Text>
            </View>
          )}

          {/* Username */}
          <View style={loginStyles.inputGroup}>
            <Text style={loginStyles.inputLabel}>Username</Text>
            <View
              style={[
                loginStyles.inputWrapper,
                loginDynamic.inputWrapper(usernameFocused),
                error && !username.trim() ? loginDynamic.inputWrapperError() : undefined,
              ]}>
              <Icon name="user" size={20} color="#333" style={loginStyles.inputIcon} />
              <TextInput
                style={loginStyles.input}
                placeholder="Enter username"
                placeholderTextColor="#555870"
                autoCapitalize="none"
                autoCorrect={false}
                value={username}
                onChangeText={v => { setUsername(v); setError(''); }}
                onFocus={() => setUserFocused(true)}
                onBlur={() => setUserFocused(false)}
              />
            </View>
          </View>

          {/* Password */}
          <View style={loginStyles.inputGroup}>
            <Text style={loginStyles.inputLabel}>Password</Text>
            <View
              style={[
                loginStyles.inputWrapper,
                loginDynamic.inputWrapper(passwordFocused),
                error && !password.trim() ? loginDynamic.inputWrapperError() : undefined,
              ]}>
              <Icon name="lock" size={20} color="#333" style={loginStyles.inputIcon} />
              <TextInput
                style={loginStyles.input}
                placeholder="Enter password"
                placeholderTextColor="#555870"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={v => { setPassword(v); setError(''); }}
                onFocus={() => setPassFocused(true)}
                onBlur={() => setPassFocused(false)}
              />
              <TouchableOpacity
                style={loginStyles.eyeBtn}
                onPress={() => setShowPassword(prev => !prev)}
                activeOpacity={0.7}>
                <Text>{showPassword ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Login button */}
          <TouchableOpacity
            style={[loginStyles.loginBtn, loginDynamic.loginBtn(loading)]}
            onPress={handleLogin}
            activeOpacity={0.8}
            disabled={loading}>
            {loading
              ? <ActivityIndicator color="#fff" size="small" />
              : <Text style={loginStyles.loginBtnText}>Sign In →</Text>}
          </TouchableOpacity>

          {/* Register Link */}
          <TouchableOpacity style={loginStyles.linkContainer} onPress={onNavigateRegister}>
            <Text style={loginStyles.linkText}>
              Don't have an account? <Text style={loginStyles.linkTextBold}>Register</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
