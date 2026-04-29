import { StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Colors from '../constants/colors';

export const registerStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  logoImage: {
    top: 20,
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginBottom: 24,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
  },

  // Brand section  
  logoWrap: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
  },
  logoEmoji: { fontSize: 38 },
  appName: { fontSize: 32, fontWeight: '800', color: Colors.text, letterSpacing: 0.5 },
  appTagline: { fontSize: 14, color: Colors.textMuted, marginTop: 6, marginBottom: 40 },

  // Card
  card: {
    width: '100%',
    backgroundColor: Colors.card,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  cardTitle: { fontSize: 20, fontWeight: '700', color: Colors.text, marginBottom: 6 },
  cardSub: { fontSize: 13, color: Colors.textMuted, marginBottom: 28 },

  // Input group
  inputGroup: { marginBottom: 18 },
  inputLabel: { fontSize: 12, fontWeight: '600', color: Colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.8 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    height: 52,
  },
  inputIcon: { fontSize: 18, marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
  },
  eyeBtn: { padding: 4 },

  // Error
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF444422',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  errorIcon: { fontSize: 16, marginRight: 8 },
  errorText: { fontSize: 13, color: '#EF4444', fontWeight: '600' },

  // Button
  primaryBtn: {
    height: 54,
    borderRadius: 16,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryBtnText: { fontSize: 16, fontWeight: '700', color: '#fff', letterSpacing: 0.4 },

  // Navigation Links
  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  linkTextBold: {
    color: Colors.accent,
    fontWeight: '700',
  },
  
  // Step Indicator
  stepContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    gap: 8,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.cardBorder,
  },
  stepDotActive: {
    backgroundColor: Colors.accent,
    width: 24,
  },
});

/** Dynamic factories */
export const registerDynamic = {
  inputWrapper: (focused: boolean): ViewStyle => ({
    borderColor: focused ? Colors.accent : Colors.cardBorder,
  }),
  inputWrapperError: (): ViewStyle => ({
    borderColor: Colors.red,
  }),
  primaryBtn: (loading: boolean): ViewStyle => ({
    opacity: loading ? 0.7 : 1,
  }),
};
