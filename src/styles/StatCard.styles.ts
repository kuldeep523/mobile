import { StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Colors from '../constants/colors';

/** Static styles */
export const statCardStyles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  icon:  { fontSize: 22, marginBottom: 8 },
  value: { fontSize: 24, fontWeight: '800', color: Colors.text, marginBottom: 2 },
  label: { fontSize: 12, color: Colors.textMuted, marginBottom: 8 },
  deltaBadge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  deltaText:  { fontSize: 12, fontWeight: '600' },
});

/** Dynamic style factories (driven by the stat's accent colour) */
export const statCardDynamic = {
  card: (color: string): ViewStyle => ({
    borderTopColor: color,
    borderTopWidth: 3,
  }),
  deltaBadge: (color: string): ViewStyle => ({
    backgroundColor: color + '22',
  }),
  deltaText: (color: string): TextStyle => ({
    color,
  }),
};
