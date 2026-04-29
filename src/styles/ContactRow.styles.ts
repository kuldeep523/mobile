import { StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Colors from '../constants/colors';

/** Static styles */
export const contactRowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  avatarWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.accent + '33',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarEmoji: { fontSize: 20 },
  info:        { flex: 1 },
  name:        { fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 2 },
  company:     { fontSize: 12, color: Colors.textMuted },
  badge:       { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText:   { fontSize: 11, fontWeight: '700' },
});

/** Dynamic style factories (driven by contact status colour) */
export const contactRowDynamic = {
  badge: (color: string): ViewStyle => ({
    backgroundColor: color + '22',
  }),
  badgeText: (color: string): TextStyle => ({
    color,
  }),
};
