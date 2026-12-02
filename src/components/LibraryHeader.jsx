import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../theme';

function Stat({ value, label }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value ?? '—'}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function LibraryHeader({ stats }) {
  const insets = useSafeAreaInsets();
  const total = stats?.total ?? 0;
  const lendo = stats?.porStatus?.lendo ?? 0;
  const lidos = stats?.porStatus?.lido ?? 0;

  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing.lg }]}>
      <View style={styles.circleLarge} />
      <View style={styles.circleSmall} />

      <View style={styles.brandRow}>
        <View style={styles.brandMark}>
          <Ionicons name="book" size={15} color={colors.primaryDark} />
        </View>
        <Text style={styles.eyebrow}>ESTANTE PESSOAL</Text>
      </View>

      <Text style={styles.title}>Minha Biblioteca</Text>
      <Text style={styles.subtitle}>
        {total === 0
          ? 'Comece a montar sua coleção hoje.'
          : `${total} ${total === 1 ? 'livro guardado' : 'livros guardados'} na sua estante.`}
      </Text>

      <View style={styles.statsRow}>
        <Stat value={total} label="Total" />
        <View style={styles.divider} />
        <Stat value={lendo} label="Lendo" />
        <View style={styles.divider} />
        <Stat value={lidos} label="Lidos" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg + 4,
    paddingBottom: spacing.xxl + 6,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
  },
  circleLarge: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    top: -90,
    right: -60,
  },
  circleSmall: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    bottom: -40,
    left: -30,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  brandMark: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyebrow: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  title: {
    color: colors.white,
    fontFamily: fonts.serif,
    fontSize: 31,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 13,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    marginTop: spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: colors.white,
    fontFamily: fonts.serif,
    fontSize: 21,
    fontWeight: '700',
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10.5,
    fontWeight: '600',
    letterSpacing: 0.6,
    marginTop: 2,
    textTransform: 'uppercase',
  },
  divider: {
    width: 1,
    height: 26,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
  },
});
