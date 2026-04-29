import { StyleSheet, ViewStyle } from 'react-native';
import Colors from '../constants/colors';

/** Static styles */
export const homeScreenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.bg,
    paddingHorizontal: 16,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  greeting:      { fontSize: 13, color: Colors.textMuted, marginBottom: 2 },
  userName:      { fontSize: 22, fontWeight: '700', color: Colors.text },
  avatarBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: { color: '#fff', fontWeight: '700', fontSize: 15 },

  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 22,
  },
  searchIcon:        { fontSize: 16, marginRight: 10 },
  searchPlaceholder: { color: Colors.textDim, fontSize: 14 },

  // Section headings
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 12 },
  seeAll:       { fontSize: 13, color: Colors.accentLight, marginBottom: 12 },

  // Stats grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  // Contacts list
  contactList: { marginBottom: 24 },
  separator:   { height: 1, backgroundColor: Colors.cardBorder },

  // Activity card wrapper
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    marginBottom: 24,
  },
});

/** Dynamic factories — safe-area inset values */
export const homeScreenDynamic = {
  header: (topInset: number): ViewStyle => ({
    paddingTop: topInset + 16,
  }),
  scrollContent: (bottomInset: number): ViewStyle => ({
    paddingBottom: 90 + bottomInset,
  }),
};
