import { StyleSheet, Text, View } from 'react-native';

import { STATUS_META } from '../constants/books';
import { radius, spacing } from '../theme';

export default function StatusBadge({ status, compact = false }) {
  const meta = STATUS_META[status] || STATUS_META.quero_ler;

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: meta.background },
        compact && styles.badgeCompact,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: meta.color }]} />
      <Text style={[styles.label, { color: meta.color }, compact && styles.labelCompact]}>
        {meta.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  badgeCompact: {
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginRight: 5,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  labelCompact: {
    fontSize: 10,
  },
});
