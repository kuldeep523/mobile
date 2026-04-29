import { StyleSheet, ViewStyle } from 'react-native';
import Colors from '../constants/colors';

/** Static styles */
export const tabBarStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
    paddingTop: 10,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  item: { flex: 1, alignItems: 'center' },
  icon: { fontSize: 18, marginBottom: 3 },
  label: { fontSize: 10, color: Colors.textDim },
  labelActive: { color: Colors.accentLight, fontWeight: '700' },
  indicator: {
    position: 'absolute',
    top: -10,
    width: 24,
    height: 3,
    backgroundColor: Colors.accentLight,
    borderRadius: 2,
  },
});

/** Dynamic factory — safe-area bottom inset */
export const tabBarDynamic = {
  bar: (bottomInset: number): ViewStyle => ({
    paddingBottom: bottomInset || 12,
  }),
};
