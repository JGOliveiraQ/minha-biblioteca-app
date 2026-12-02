import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius, spacing } from '../theme';

export default function EmptyState({ filtered, onAdd, onClearFilters }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons
          name={filtered ? 'search-outline' : 'library-outline'}
          size={30}
          color={colors.primary}
        />
      </View>

      <Text style={styles.title}>
        {filtered ? 'Nenhum livro encontrado' : 'Sua estante está vazia'}
      </Text>

      <Text style={styles.message}>
        {filtered
          ? 'Tente outro termo de busca ou remova os filtros aplicados.'
          : 'Comece cadastrando o primeiro livro da sua biblioteca pessoal.'}
      </Text>

      {filtered ? (
        <Pressable
          onPress={onClearFilters}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Limpar filtros</Text>
        </Pressable>
      ) : (
        <Pressable
          onPress={onAdd}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Ionicons name="add" size={18} color={colors.white} />
          <Text style={styles.buttonText}>Cadastrar livro</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 19,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  message: {
    fontSize: 13.5,
    lineHeight: 20,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    maxWidth: 280,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md - 2,
    borderRadius: radius.pill,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: colors.white,
    fontSize: 13.5,
    fontWeight: '700',
  },
});
