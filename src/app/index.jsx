import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { booksApi } from '../api/books';
import BookCard from '../components/BookCard';
import BookFormModal from '../components/BookFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import FilterChips from '../components/FilterChips';
import LibraryHeader from '../components/LibraryHeader';
import SearchBar from '../components/SearchBar';
import Toast from '../components/Toast';
import { SORT_OPTIONS, STATUS_META, STATUS_OPTIONS } from '../constants/books';
import { colors, fonts, radius, shadow, spacing } from '../theme';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [sort, setSort] = useState('recentes');

  const [formVisible, setFormVisible] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const loadData = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setLoading(true);

      try {
        const [list, statsData] = await Promise.all([
          booksApi.list({ status: statusFilter, search: debouncedSearch, sort }),
          booksApi.stats(),
        ]);

        setBooks(list);
        setStats(statsData);
        setError(null);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [debouncedSearch, statusFilter, sort]
  );

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(timer);
  }, [search]);

  const filterOptions = useMemo(
    () => [
      { value: 'todos', label: 'Todos', count: stats?.total ?? 0 },
      ...STATUS_OPTIONS.map((status) => ({
        value: status,
        label: STATUS_META[status].label,
        count: stats?.porStatus?.[status] ?? 0,
      })),
    ],
    [stats]
  );

  const sortLabel = SORT_OPTIONS.find((option) => option.value === sort)?.label ?? 'Recentes';
  const isFiltered = Boolean(debouncedSearch.trim() || statusFilter !== 'todos');

  function openCreateForm() {
    setEditingBook(null);
    setFormVisible(true);
  }

  function openEditForm(book) {
    setEditingBook(book);
    setFormVisible(true);
  }

  function closeForm() {
    setFormVisible(false);
  }

  async function handleSubmit(payload) {
    if (editingBook?.id) {
      await booksApi.update(editingBook.id, payload);
      showToast('Livro atualizado com sucesso.');
    } else {
      await booksApi.create(payload);
      showToast('Livro adicionado à sua estante.');
    }

    setFormVisible(false);
    loadData({ silent: true });
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      await booksApi.remove(deleteTarget.id);
      setDeleteTarget(null);
      showToast('Livro removido da estante.');
      loadData({ silent: true });
    } catch (deleteError) {
      showToast(deleteError.message, 'error');
    } finally {
      setDeleting(false);
    }
  }

  function handleRefresh() {
    setRefreshing(true);
    loadData({ silent: true });
  }

  function cycleSort() {
    const currentIndex = SORT_OPTIONS.findIndex((option) => option.value === sort);
    setSort(SORT_OPTIONS[(currentIndex + 1) % SORT_OPTIONS.length].value);
  }

  function clearFilters() {
    setSearch('');
    setDebouncedSearch('');
    setStatusFilter('todos');
  }

  const header = (
    <View>
      <LibraryHeader stats={stats} />

      <View style={styles.controls}>
        <SearchBar value={search} onChangeText={setSearch} onClear={() => setSearch('')} />

        <View style={styles.filters}>
          <FilterChips options={filterOptions} value={statusFilter} onChange={setStatusFilter} />
        </View>

        <View style={styles.sectionRow}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Sua estante</Text>
            {loading && books.length > 0 ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : null}
          </View>

          <Pressable
            onPress={cycleSort}
            accessibilityRole="button"
            accessibilityLabel={`Ordenar por ${sortLabel}`}
            style={({ pressed }) => [styles.sortButton, pressed && styles.pressed]}
          >
            <Ionicons name="swap-vertical" size={14} color={colors.textMuted} />
            <Text style={styles.sortText}>{sortLabel}</Text>
          </Pressable>
        </View>

        {error ? (
          <View style={styles.errorBanner}>
            <Ionicons name="cloud-offline-outline" size={18} color={colors.danger} />
            <View style={styles.errorContent}>
              <Text style={styles.errorTitle}>Não foi possível carregar</Text>
              <Text style={styles.errorMessage}>{error}</Text>
            </View>
            <Pressable
              onPress={() => loadData()}
              accessibilityRole="button"
              style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}
            >
              <Text style={styles.retryText}>Tentar</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <BookCard book={item} onEdit={openEditForm} onDelete={setDeleteTarget} />
          </View>
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={
          loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.loadingText}>Carregando sua estante...</Text>
            </View>
          ) : (
            <View style={styles.emptyWrapper}>
              <EmptyState
                filtered={isFiltered}
                onAdd={openCreateForm}
                onClearFilters={clearFilters}
              />
            </View>
          )
        }
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      />

      <Pressable
        onPress={openCreateForm}
        accessibilityRole="button"
        accessibilityLabel="Adicionar novo livro"
        style={({ pressed }) => [
          styles.fab,
          { bottom: insets.bottom + spacing.xl },
          pressed && styles.fabPressed,
        ]}
      >
        <LinearGradient
          colors={['#2E6B52', colors.primary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fabGradient}
        >
          <Ionicons name="add" size={30} color={colors.white} />
        </LinearGradient>
      </Pressable>

      <BookFormModal
        visible={formVisible}
        initialBook={editingBook}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        visible={Boolean(deleteTarget)}
        title="Excluir livro?"
        message={
          deleteTarget
            ? `"${deleteTarget.title}" será removido da sua estante. Essa ação não pode ser desfeita.`
            : ''
        }
        loading={deleting}
        onCancel={() => (deleting ? null : setDeleteTarget(null))}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onHide={() => setToast(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingBottom: 120,
    flexGrow: 1,
  },
  controls: {
    paddingHorizontal: spacing.lg + 4,
    marginTop: -spacing.md - 2,
  },
  filters: {
    marginTop: spacing.md,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sectionTitle: {
    fontFamily: fonts.serif,
    fontSize: 19,
    fontWeight: '700',
    color: colors.text,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sortText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textMuted,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  errorContent: {
    flex: 1,
  },
  errorTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: colors.danger,
  },
  errorMessage: {
    fontSize: 11.5,
    color: colors.danger,
    marginTop: 2,
    lineHeight: 16,
  },
  retryButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.danger,
  },
  retryText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.white,
  },
  cardWrapper: {
    paddingHorizontal: spacing.lg + 4,
  },
  loadingBox: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  loadingText: {
    marginTop: spacing.md,
    color: colors.textMuted,
    fontSize: 13,
  },
  emptyWrapper: {
    paddingHorizontal: spacing.lg,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg + 4,
    borderRadius: 30,
    ...shadow.floating,
  },
  fabPressed: {
    transform: [{ scale: 0.96 }],
  },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
});
