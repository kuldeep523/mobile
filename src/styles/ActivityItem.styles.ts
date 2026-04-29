import { StyleSheet } from 'react-native';
import Colors from '../constants/colors';

export const activityItemStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.accent + '22',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  icon: { fontSize: 16 },
  body: { flex: 1 },
  text: { fontSize: 13, color: Colors.text, marginBottom: 3 },
  time: { fontSize: 11, color: Colors.textDim },
});
