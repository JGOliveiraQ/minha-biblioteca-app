import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { STATUS_META, STATUS_OPTIONS } from '../constants/books';
import { colors, fonts, radius, spacing } from '../theme';
import StarRating from './StarRating';

const EMPTY_FORM = {
  title: '',
  author: '',
  genre: '',
  year: '',
  status: 'quero_ler',
  rating: 0,
  notes: '',
};

function FormInput({ style, onFocus, onBlur, ...props }) {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      {...props}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      placeholderTextColor="#A49B8B"
      style={[styles.input, focused && styles.inputFocused, style]}
    />
  );
}

function Field({ label, children, hint }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

export default function BookFormModal({ visible, initialBook, onClose, onSubmit }) {
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const isEditing = Boolean(initialBook?.id);

  useEffect(() => {
    if (!visible) return;

    setError(null);
    setSaving(false);
    setForm(
      initialBook
        ? {
            title: initialBook.title ?? '',
            author: initialBook.author ?? '',
            genre: initialBook.genre ?? '',
            year: initialBook.year ? String(initialBook.year) : '',
            status: initialBook.status ?? 'quero_ler',
            rating: initialBook.rating ?? 0,
            notes: initialBook.notes ?? '',
          }
        : EMPTY_FORM
    );
  }, [visible, initialBook]);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function validate() {
    if (!form.title.trim()) return 'Informe o título do livro.';
    if (!form.author.trim()) return 'Informe o autor do livro.';
    if (form.title.trim().length > 120) return 'O título deve ter no máximo 120 caracteres.';
    if (form.author.trim().length > 120) return 'O autor deve ter no máximo 120 caracteres.';

    if (form.year.trim()) {
      const year = Number(form.year);
      if (!Number.isInteger(year) || year < 0 || year > 2100) {
        return 'Informe um ano válido, entre 0 e 2100.';
      }
    }

    if (form.notes.trim().length > 1000) {
      return 'As anotações devem ter no máximo 1000 caracteres.';
    }

    return null;
  }

  async function handleSubmit() {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await onSubmit({
        title: form.title.trim(),
        author: form.author.trim(),
        genre: form.genre.trim() || 'Não informado',
        year: form.year.trim() ? Number(form.year) : null,
        status: form.status,
        rating: Number(form.rating) || 0,
        notes: form.notes.trim(),
      });
    } catch (submitError) {
      setError(submitError.message || 'Não foi possível salvar o livro.');
    } finally {
      setSaving(false);
    }
  }

  function handleClose() {
    if (saving) return;
    onClose();
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />

        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing.lg) }]}>
          <View style={styles.grabber} />

          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.eyebrow}>{isEditing ? 'EDITAR LIVRO' : 'NOVO LIVRO'}</Text>
              <Text style={styles.title}>{isEditing ? 'Atualizar registro' : 'Adicionar à estante'}</Text>
            </View>

            <Pressable
              onPress={handleClose}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Fechar formulário"
              style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
            >
              <Ionicons name="close" size={20} color={colors.textMuted} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Field label="Título *">
              <FormInput
                value={form.title}
                onChangeText={(value) => updateField('title', value)}
                placeholder="Ex.: O Senhor dos Anéis"
                maxLength={120}
                returnKeyType="next"
              />
            </Field>

            <Field label="Autor *">
              <FormInput
                value={form.author}
                onChangeText={(value) => updateField('author', value)}
                placeholder="Ex.: J. R. R. Tolkien"
                maxLength={120}
                returnKeyType="next"
              />
            </Field>

            <View style={styles.row}>
              <View style={styles.flexField}>
                <Field label="Gênero">
                  <FormInput
                    value={form.genre}
                    onChangeText={(value) => updateField('genre', value)}
                    placeholder="Ex.: Fantasia"
                    maxLength={60}
                  />
                </Field>
              </View>

              <View style={styles.yearField}>
                <Field label="Ano">
                  <FormInput
                    value={form.year}
                    onChangeText={(value) => updateField('year', value.replace(/[^0-9]/g, ''))}
                    placeholder="1954"
                    keyboardType="number-pad"
                    maxLength={4}
                  />
                </Field>
              </View>
            </View>

            <Field label="Status de leitura">
              <View style={styles.statusRow}>
                {STATUS_OPTIONS.map((status) => {
                  const meta = STATUS_META[status];
                  const selected = form.status === status;

                  return (
                    <Pressable
                      key={status}
                      onPress={() => updateField('status', status)}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      style={({ pressed }) => [
                        styles.statusChip,
                        selected && styles.statusChipSelected,
                        pressed && styles.pressed,
                      ]}
                    >
                      <View
                        style={[
                          styles.statusDot,
                          { backgroundColor: selected ? colors.white : meta.color },
                        ]}
                      />
                      <Text
                        style={[styles.statusLabel, selected && styles.statusLabelSelected]}
                      >
                        {meta.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Field>

            <Field
              label="Sua avaliação"
              hint={form.rating > 0 ? `${form.rating} de 5 estrelas` : 'Toque nas estrelas para avaliar'}
            >
              <View style={styles.ratingRow}>
                <StarRating
                  value={form.rating}
                  size={26}
                  onChange={(value) => updateField('rating', value)}
                />
              </View>
            </Field>

            <Field label="Anotações">
              <FormInput
                value={form.notes}
                onChangeText={(value) => updateField('notes', value)}
                placeholder="Impressões, citações, onde parou..."
                multiline
                maxLength={1000}
                style={styles.textarea}
                textAlignVertical="top"
              />
            </Field>

            {error ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle-outline" size={17} color={colors.danger} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}
          </ScrollView>

          <View style={styles.actions}>
            <Pressable
              onPress={handleClose}
              disabled={saving}
              accessibilityRole="button"
              accessibilityLabel="Cancelar cadastro"
              style={({ pressed }) => [styles.button, styles.cancelButton, pressed && styles.pressed]}
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </Pressable>

            <Pressable
              onPress={handleSubmit}
              disabled={saving}
              accessibilityRole="button"
              accessibilityLabel={isEditing ? 'Salvar alterações' : 'Adicionar livro'}
              style={({ pressed }) => [styles.button, styles.saveButton, pressed && styles.pressed]}
            >
              {saving ? (
                <ActivityIndicator size="small" color={colors.white} />
              ) : (
                <>
                  <Ionicons name={isEditing ? 'checkmark' : 'add'} size={18} color={colors.white} />
                  <Text style={styles.saveText}>{isEditing ? 'Salvar alterações' : 'Adicionar livro'}</Text>
                </>
              )}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.overlay,
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg + 2,
    paddingTop: spacing.sm,
    maxHeight: '94%',
  },
  grabber: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  headerText: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 1.6,
    color: colors.accent,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginTop: 3,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  scroll: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingBottom: spacing.sm,
  },
  field: {
    marginBottom: spacing.md + 2,
  },
  label: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.4,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md + 2,
    paddingVertical: Platform.OS === 'ios' ? spacing.md + 2 : spacing.sm + 2,
    fontSize: 14.5,
    color: colors.text,
  },
  inputFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
  },
  textarea: {
    minHeight: 92,
    paddingTop: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  flexField: {
    flex: 1,
  },
  yearField: {
    width: 96,
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statusChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
  },
  statusLabelSelected: {
    color: colors.white,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignSelf: 'flex-start',
  },
  hint: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 5,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  errorText: {
    flex: 1,
    color: colors.danger,
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  button: {
    height: 50,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  cancelButton: {
    flex: 0.8,
    backgroundColor: colors.surfaceMuted,
  },
  saveButton: {
    flex: 1.4,
    backgroundColor: colors.primary,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  saveText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
  },
  pressed: {
    opacity: 0.82,
  },
});
