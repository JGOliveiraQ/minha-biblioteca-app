import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getCoverColors, getInitials } from '../constants/books';
import { colors, fonts, radius, shadow, spacing } from '../theme';
import StarRating from './StarRating';
import StatusBadge from './StatusBadge';

export default function BookCard({ book, onEdit, onDelete }) {
  const coverColors = getCoverColors(book.title);
  const meta = [book.genre, book.year].filter(Boolean).join(' · ');

  return (
    <View style={styles.card}>
      <Pressable
        style={({ pressed }) => [styles.content, pressed && styles.contentPressed]}
        onPress={() => onEdit(book)}
        accessibilityRole="button"
        accessibilityLabel={`Editar ${book.title}`}
      >
        <LinearGradient
          colors={coverColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cover}
        >
          <Text style={styles.coverInitials}>{getInitials(book.title)}</Text>
          <View style={styles.coverLine} />
        </LinearGradient>

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {book.title}
          </Text>
          <Text style={styles.author} numberOfLines={1}>
            {book.author}
          </Text>

          {meta ? <Text style={styles.meta}>{meta.toUpperCase()}</Text> : null}

          <View style={styles.footer}>
            <StatusBadge status={book.status} compact />
            {book.rating > 0 ? <StarRating value={book.rating} size={12} /> : null}
          </View>

          {book.notes ? (
            <Text style={styles.notes} numberOfLines={2}>
              “{book.notes}”
            </Text>
          ) : null}
        </View>
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          onPress={() => onEdit(book)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Editar ${book.title}`}
          style={({ pressed }) => [styles.actionButton, pressed && styles.actionPressed]}
        >
          <Ionicons name="create-outline" size={17} color={colors.textMuted} />
        </Pressable>

        <Pressable
          onPress={() => onDelete(book)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Excluir ${book.title}`}
          style={({ pressed }) => [styles.actionButton, pressed && styles.actionPressed]}
        >
          <Ionicons name="trash-outline" size={17} color={colors.danger} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: radius.md,
  },
  contentPressed: {
    opacity: 0.7,
  },
  cover: {
    width: 58,
    height: 84,
    borderRadius: 8,
    padding: 7,
    justifyContent: 'space-between',
    marginRight: spacing.md,
  },
  coverInitials: {
    color: 'rgba(255, 255, 255, 0.95)',
    fontFamily: fonts.serif,
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: 1,
  },
  coverLine: {
    width: 16,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  info: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 15.5,
    lineHeight: 20,
    fontWeight: '700',
    color: colors.text,
  },
  author: {
    fontSize: 12.5,
    color: colors.textMuted,
    marginTop: 2,
  },
  meta: {
    fontSize: 9.5,
    letterSpacing: 0.7,
    color: colors.accent,
    fontWeight: '700',
    marginTop: 6,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: spacing.sm,
  },
  notes: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textMuted,
    fontStyle: 'italic',
    marginTop: 8,
  },
  actions: {
    justifyContent: 'flex-start',
    gap: 6,
  },
  actionButton: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  actionPressed: {
    opacity: 0.55,
  },
});
