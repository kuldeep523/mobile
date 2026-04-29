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
import { registerDynamic, registerStyles } from '../styles/RegisterScreen.styles';
import Icon from 'react-native-vector-icons/FontAwesome';
import { registerUser } from '../services/authService';

interface Props {
  onLoginSuccess: () => void;
  onNavigateLogin: () => void;
}

export default function RegisterScreen({ onLoginSuccess, onNavigateLogin }: Props) {
  const insets = useSafeAreaInsets();

  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleNextStep1 = () => {
    setError('');
    if (!mobile.trim()) {
      setError('Please enter your mobile number.');
      return;
    }
    setStep(2);
  };

  const handleNextStep2 = () => {
    setError('');
    if (otp !== '123456') {
      setError('Invalid OTP. Please enter 123456.');
      return;
    }
    setStep(3);
  };

  const handleRegister = async () => {
    setError('');
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      const response = await registerUser({
        name: name.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        password,
      });
      // Persist session
      await AsyncStorage.setItem('isLoggedIn', 'true');
      await AsyncStorage.setItem('authToken', response.token);
      await AsyncStorage.setItem('userData', JSON.stringify(response.user));
      onLoginSuccess();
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
      style={registerStyles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View
        style={[
          registerStyles.gradient,
          { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
        ]}>

        {/* ── Brand ── */}
        <View style={registerStyles.logoWrap}>
          <Image source={require('../images/logo.png')} style={registerStyles.logoImage} />
        </View>

        {/* ── Card ── */}
        <View style={registerStyles.card}>
          
          {/* Step Indicator */}
          <View style={registerStyles.stepContainer}>
            <View style={[registerStyles.stepDot, step >= 1 && registerStyles.stepDotActive]} />
            <View style={[registerStyles.stepDot, step >= 2 && registerStyles.stepDotActive]} />
            <View style={[registerStyles.stepDot, step >= 3 && registerStyles.stepDotActive]} />
          </View>

          {/* Error banner */}
          {error !== '' && (
            <View style={registerStyles.errorBanner}>
              <Icon name="warning" size={20} color="#d62828" style={registerStyles.errorIcon} />
              <Text style={registerStyles.errorText}>{error}</Text>
            </View>
          )}

          {step === 1 && (
            <>
              {/* Mobile */}
              <View style={registerStyles.inputGroup}>
                <Text style={registerStyles.inputLabel}>Mobile Number</Text>
                <View
                  style={[
                    registerStyles.inputWrapper,
                    registerDynamic.inputWrapper(focusedInput === 'mobile'),
                    error && !mobile.trim() ? registerDynamic.inputWrapperError() : undefined,
                  ]}>
                  <Icon name="phone" size={20} color="#333" style={registerStyles.inputIcon} />
                  <TextInput
                    style={registerStyles.input}
                    placeholder="Enter mobile number"
                    placeholderTextColor="#555870"
                    keyboardType="phone-pad"
                    value={mobile}
                    onChangeText={v => { setMobile(v); setError(''); }}
                    onFocus={() => setFocusedInput('mobile')}
                    onBlur={() => setFocusedInput(null)}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={[registerStyles.primaryBtn, registerDynamic.primaryBtn(loading)]}
                onPress={handleNextStep1}
                activeOpacity={0.8}>
                <Text style={registerStyles.primaryBtnText}>Next →</Text>
              </TouchableOpacity>
            </>
          )}

          {step === 2 && (
            <>
              {/* OTP */}
              <View style={registerStyles.inputGroup}>
                <Text style={registerStyles.inputLabel}>OTP</Text>
                <View
                  style={[
                    registerStyles.inputWrapper,
                    registerDynamic.inputWrapper(focusedInput === 'otp'),
                    error && !otp.trim() ? registerDynamic.inputWrapperError() : undefined,
                  ]}>
                  <Icon name="lock" size={20} color="#333" style={registerStyles.inputIcon} />
                  <TextInput
                    style={registerStyles.input}
                    placeholder="Enter OTP (123456)"
                    placeholderTextColor="#555870"
                    keyboardType="number-pad"
                    value={otp}
                    onChangeText={v => { setOtp(v); setError(''); }}
                    onFocus={() => setFocusedInput('otp')}
                    onBlur={() => setFocusedInput(null)}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={[registerStyles.primaryBtn, registerDynamic.primaryBtn(loading)]}
                onPress={handleNextStep2}
                activeOpacity={0.8}>
                <Text style={registerStyles.primaryBtnText}>Next →</Text>
              </TouchableOpacity>
            </>
          )}

          {step === 3 && (
            <>
              {/* Name */}
              <View style={registerStyles.inputGroup}>
                <Text style={registerStyles.inputLabel}>Full Name</Text>
                <View
                  style={[
                    registerStyles.inputWrapper,
                    registerDynamic.inputWrapper(focusedInput === 'name'),
                    error && !name.trim() ? registerDynamic.inputWrapperError() : undefined,
                  ]}>
                  <Icon name="user" size={20} color="#333" style={registerStyles.inputIcon} />
                  <TextInput
                    style={registerStyles.input}
                    placeholder="Enter full name"
                    placeholderTextColor="#555870"
                    autoCapitalize="words"
                    value={name}
                    onChangeText={v => { setName(v); setError(''); }}
                    onFocus={() => setFocusedInput('name')}
                    onBlur={() => setFocusedInput(null)}
                  />
                </View>
              </View>

              {/* Email */}
              <View style={registerStyles.inputGroup}>
                <Text style={registerStyles.inputLabel}>Email Address</Text>
                <View
                  style={[
                    registerStyles.inputWrapper,
                    registerDynamic.inputWrapper(focusedInput === 'email'),
                    error && !email.trim() ? registerDynamic.inputWrapperError() : undefined,
                  ]}>
                  <Icon name="envelope" size={18} color="#333" style={registerStyles.inputIcon} />
                  <TextInput
                    style={registerStyles.input}
                    placeholder="Enter email address"
                    placeholderTextColor="#555870"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={v => { setEmail(v); setError(''); }}
                    onFocus={() => setFocusedInput('email')}
                    onBlur={() => setFocusedInput(null)}
                  />
                </View>
              </View>

              {/* Password */}
              <View style={registerStyles.inputGroup}>
                <Text style={registerStyles.inputLabel}>Password</Text>
                <View
                  style={[
                    registerStyles.inputWrapper,
                    registerDynamic.inputWrapper(focusedInput === 'password'),
                    error && !password.trim() ? registerDynamic.inputWrapperError() : undefined,
                  ]}>
                  <Icon name="lock" size={20} color="#333" style={registerStyles.inputIcon} />
                  <TextInput
                    style={registerStyles.input}
                    placeholder="Min. 6 characters"
                    placeholderTextColor="#555870"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={v => { setPassword(v); setError(''); }}
                    onFocus={() => setFocusedInput('password')}
                    onBlur={() => setFocusedInput(null)}
                  />
                  <TouchableOpacity
                    style={registerStyles.eyeBtn}
                    onPress={() => setShowPassword(prev => !prev)}
                    activeOpacity={0.7}>
                    <Text>{showPassword ? '🙈' : '👁️'}</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={[registerStyles.primaryBtn, registerDynamic.primaryBtn(loading)]}
                onPress={handleRegister}
                activeOpacity={0.8}
                disabled={loading}>
                {loading
                  ? <ActivityIndicator color="#fff" size="small" />
                  : <Text style={registerStyles.primaryBtnText}>Register →</Text>}
              </TouchableOpacity>
            </>
          )}

          {/* Login Link */}
          <TouchableOpacity style={registerStyles.linkContainer} onPress={onNavigateLogin}>
            <Text style={registerStyles.linkText}>
              Already have an account? <Text style={registerStyles.linkTextBold}>Sign in</Text>
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
