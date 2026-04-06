import { View, Text, StyleSheet } from 'react-native';
import { STATUS_COLORS } from '../utils/constants';

export default function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || STATUS_COLORS.Unknown;
  return (
    <View style={[styles.badge, { borderColor: color }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.text}>{status || 'Unknown'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  text: { fontSize: 12, fontWeight: '600', color: '#333' }
});