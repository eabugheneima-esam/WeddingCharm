import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useApp } from '@/hooks/useApp';
import { useLanguage } from '@/hooks/useLanguage';

type CategoryKey = 'all' | 'venue' | 'photos' | 'attire' | 'catering' | 'flowers' | 'guests' | 'travel' | 'cake' | 'custom';
const PRESET_CATEGORY_KEYS: CategoryKey[] = ['all', 'venue', 'photos', 'attire', 'catering', 'flowers', 'guests', 'travel', 'cake'];

const EN_CATEGORY_MAP: Record<string, string> = {
  all: 'All',
  venue: 'Venue',
  photos: 'Photos',
  attire: 'Attire',
  catering: 'Catering',
  flowers: 'Flowers',
  guests: 'Guests',
  travel: 'Travel',
  cake: 'Cake',
  custom: 'Custom',
};

// Animated checklist item wrapper
function AnimatedCheckItem({ children, isNew }: { children: React.ReactNode; isNew: boolean }) {
  const anim = useRef(new Animated.Value(isNew ? 0 : 1)).current;

  useEffect(() => {
    if (isNew) {
      Animated.timing(anim, {
        toValue: 1,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }
  }, []);

  return (
    <Animated.View style={{ opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-12, 0] }) }] }}>
      {children}
    </Animated.View>
  );
}

// Toast component
function Toast({ message, visible }: { message: string; visible: boolean }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.delay(1600),
        Animated.timing(anim, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View style={[toastStyles.container, { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
      <MaterialIcons name="check-circle" size={16} color="#fff" />
      <Text style={toastStyles.text}>{message}</Text>
    </Animated.View>
  );
}

const toastStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    backgroundColor: Colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radius.full,
    zIndex: 999,
    ...Shadow.md,
  },
  text: {
    color: '#fff',
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
  },
});

export default function PlannerScreen() {
  const insets = useSafeAreaInsets();
  const { checklistItems, toggleChecklistItem, deleteChecklistItem, addChecklistItem, weddingDate, coupleNames } = useApp();
  const { t, isRTL } = useLanguage();
  const [activeFilterKey, setActiveFilterKey] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('Venue');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [titleError, setTitleError] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  const doneCount = checklistItems.filter(i => i.done).length;
  const totalCount = checklistItems.length;
  const progress = totalCount > 0 ? doneCount / totalCount : 0;

  // Gather all unique categories from items (for dynamic filter)
  const allCategories = ['all', ...Array.from(new Set(checklistItems.map(i => i.category.toLowerCase())))];

  const getFilteredItems = useCallback(() => {
    if (activeFilterKey === 'all') return checklistItems;
    return checklistItems.filter(i => i.category.toLowerCase() === activeFilterKey.toLowerCase());
  }, [checklistItems, activeFilterKey]);

  const filtered = getFilteredItems();
  const pendingItems = filtered.filter(i => !i.done);
  const doneItems = filtered.filter(i => i.done);

  const handleOpenModal = () => {
    setNewTaskTitle('');
    setNewTaskCategory('Venue');
    setNewTaskDueDate('');
    setTitleError(false);
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (newTaskTitle.trim().length === 0) {
      setTitleError(true);
      return;
    }
    const id = Date.now().toString();
    addChecklistItem({
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      dueDate: newTaskDueDate.trim() || 'Custom task',
    });
    setLastAddedId(id);
    setNewTaskTitle('');
    setNewTaskCategory('Venue');
    setNewTaskDueDate('');
    setTitleError(false);
    setShowAddModal(false);
    // Show toast after modal closes
    setTimeout(() => setToastVisible(true), 100);
    setTimeout(() => setToastVisible(false), 2200);
  };

  const handleTitleChange = (text: string) => {
    setNewTaskTitle(text);
    if (titleError && text.trim().length > 0) setTitleError(false);
  };

  const CATEGORY_SELECT_OPTIONS = Object.keys(EN_CATEGORY_MAP).filter(k => k !== 'all' && k !== 'custom');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, isRTL && { flexDirection: 'row-reverse' }]}>
        <View>
          <Text style={[styles.headerTitle, isRTL && styles.rtlText]}>{t.planner.title}</Text>
          <Text style={[styles.headerSubtitle, isRTL && styles.rtlText]}>{coupleNames} · {weddingDate}</Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.85 }]}
          onPress={handleOpenModal}
        >
          <MaterialIcons name="add" size={24} color={Colors.white} />
        </Pressable>
      </View>

      {/* Progress card */}
      <View style={styles.progressCard}>
        <View style={[styles.progressHeader, isRTL && styles.rowReverse]}>
          <Text style={[styles.progressTitle, isRTL && styles.rtlText]}>{t.planner.overallProgress}</Text>
          <Text style={styles.progressCount}>{doneCount}/{totalCount} {t.common.done}</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
        <Text style={[styles.progressPercent, isRTL && { textAlign: 'left' }]}>
          {Math.round(progress * 100)}% {t.planner.complete}
        </Text>
      </View>

      {/* Category filter */}
      <View style={styles.filterWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.filterScroll, isRTL && styles.filterScrollRTL]}
        >
          {allCategories.map((key) => {
            const label = key === 'all'
              ? t.planner.categories.all
              : (t.planner.categories as any)[key] || key.charAt(0).toUpperCase() + key.slice(1);
            return (
              <Pressable
                key={key}
                style={[styles.filterTag, activeFilterKey === key && styles.filterTagActive]}
                onPress={() => setActiveFilterKey(key)}
              >
                <Text style={[styles.filterTagText, activeFilterKey === key && styles.filterTagTextActive]}>
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
        {/* Empty state */}
        {pendingItems.length === 0 && doneItems.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="checklist" size={48} color={Colors.border} />
            <Text style={[styles.emptyText, isRTL && styles.rtlText]}>No tasks yet. Tap + to add one!</Text>
          </View>
        ) : null}

        {/* Pending items */}
        {pendingItems.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionLabel, isRTL && styles.rtlText]}>
              {t.planner.toDo} ({pendingItems.length})
            </Text>
            {pendingItems.map((item) => (
              <AnimatedCheckItem key={item.id} isNew={item.id === lastAddedId}>
                <Pressable
                  style={({ pressed }) => [styles.checkItem, isRTL && styles.rowReverse, pressed && { opacity: 0.85 }]}
                  onPress={() => toggleChecklistItem(item.id)}
                >
                  <View style={styles.checkCircle}>
                    <MaterialIcons name="radio-button-unchecked" size={22} color={Colors.border} />
                  </View>
                  <View style={styles.checkContent}>
                    <Text style={[styles.checkTitle, isRTL && styles.rtlText]}>{item.title}</Text>
                    <View style={[styles.checkMeta, isRTL && styles.rowReverse]}>
                      <MaterialIcons name="schedule" size={12} color={Colors.textMuted} />
                      <Text style={styles.checkDue}>{item.dueDate}</Text>
                      <View style={styles.checkCategory}>
                        <Text style={styles.checkCategoryText}>{item.category}</Text>
                      </View>
                    </View>
                  </View>
                  <Pressable
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    onPress={() => deleteChecklistItem(item.id)}
                    style={styles.deleteBtn}
                  >
                    <MaterialIcons name="close" size={16} color={Colors.textMuted} />
                  </Pressable>
                </Pressable>
              </AnimatedCheckItem>
            ))}
          </View>
        ) : null}

        {/* Done items */}
        {doneItems.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionLabel, isRTL && styles.rtlText]}>
              {t.planner.completed} ({doneItems.length})
            </Text>
            {doneItems.map((item) => (
              <AnimatedCheckItem key={item.id} isNew={false}>
                <Pressable
                  style={({ pressed }) => [styles.checkItem, styles.checkItemDone, isRTL && styles.rowReverse, pressed && { opacity: 0.85 }]}
                  onPress={() => toggleChecklistItem(item.id)}
                >
                  <View style={styles.checkCircle}>
                    <MaterialIcons name="check-circle" size={22} color={Colors.secondary} />
                  </View>
                  <View style={styles.checkContent}>
                    <Text style={[styles.checkTitle, styles.checkTitleDone, isRTL && styles.rtlText]}>{item.title}</Text>
                    <View style={[styles.checkMeta, isRTL && styles.rowReverse]}>
                      <MaterialIcons name="schedule" size={12} color={Colors.textMuted} />
                      <Text style={styles.checkDue}>{item.dueDate}</Text>
                    </View>
                  </View>
                  <Pressable
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    onPress={() => deleteChecklistItem(item.id)}
                    style={styles.deleteBtn}
                  >
                    <MaterialIcons name="close" size={16} color={Colors.textMuted} />
                  </Pressable>
                </Pressable>
              </AnimatedCheckItem>
            ))}
          </View>
        ) : null}
      </ScrollView>

      {/* Toast */}
      <Toast message="Task added successfully!" visible={toastVisible} />

      {/* Add Task Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowAddModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <View style={[styles.modalContainer, { paddingTop: insets.top || Spacing.xl }]}>
            {/* Modal header */}
            <View style={[styles.modalHeader, isRTL && styles.rowReverse]}>
              <Pressable onPress={() => setShowAddModal(false)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={styles.cancelText}>{t.common.cancel}</Text>
              </Pressable>
              <Text style={styles.modalTitle}>{t.planner.addTaskTitle}</Text>
              <Pressable
                style={({ pressed }) => [styles.submitBtn, pressed && { opacity: 0.85 }]}
                onPress={handleSave}
              >
                <Text style={styles.submitText}>{t.common.add}</Text>
              </Pressable>
            </View>

            <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.modalBody} keyboardShouldPersistTaps="handled">
              {/* Task name */}
              <Text style={[styles.inputLabel, isRTL && styles.rtlText]}>{t.planner.taskNameLabel} *</Text>
              <TextInput
                style={[styles.taskInput, titleError && styles.taskInputError, isRTL && styles.rtlText]}
                placeholder={t.planner.taskNamePlaceholder}
                placeholderTextColor={Colors.textMuted}
                value={newTaskTitle}
                onChangeText={handleTitleChange}
                autoFocus
                returnKeyType="next"
              />
              {titleError ? (
                <View style={styles.errorRow}>
                  <MaterialIcons name="error-outline" size={13} color={Colors.error} />
                  <Text style={styles.errorText}>Task name is required</Text>
                </View>
              ) : null}

              {/* Category */}
              <Text style={[styles.inputLabel, { marginTop: Spacing.lg }, isRTL && styles.rtlText]}>Category</Text>
              <View style={styles.categoryGrid}>
                {CATEGORY_SELECT_OPTIONS.map((key) => {
                  const label = (t.planner.categories as any)[key] || EN_CATEGORY_MAP[key] || key;
                  const isSelected = newTaskCategory.toLowerCase() === EN_CATEGORY_MAP[key]?.toLowerCase() ||
                    newTaskCategory.toLowerCase() === key.toLowerCase();
                  return (
                    <Pressable
                      key={key}
                      style={[styles.categoryOption, isSelected && styles.categoryOptionActive]}
                      onPress={() => setNewTaskCategory(EN_CATEGORY_MAP[key] || key)}
                    >
                      <Text style={[styles.categoryOptionText, isSelected && styles.categoryOptionTextActive]}>
                        {label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* Due date */}
              <Text style={[styles.inputLabel, { marginTop: Spacing.lg }, isRTL && styles.rtlText]}>Due Date (optional)</Text>
              <TextInput
                style={[styles.taskInput, isRTL && styles.rtlText]}
                placeholder="e.g. 3 months before"
                placeholderTextColor={Colors.textMuted}
                value={newTaskDueDate}
                onChangeText={setNewTaskDueDate}
                returnKeyType="done"
                onSubmitEditing={handleSave}
              />

              {/* Save button (alternative) */}
              <Pressable
                style={({ pressed }) => [styles.saveFullBtn, pressed && { opacity: 0.85 }]}
                onPress={handleSave}
              >
                <MaterialIcons name="add-task" size={18} color={Colors.white} />
                <Text style={styles.saveFullBtnText}>Add Task</Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.base,
    paddingTop: Spacing.sm,
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  headerTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    fontWeight: Typography.medium,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.md,
  },
  progressCard: {
    marginHorizontal: Spacing.xl,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    marginBottom: Spacing.base,
    ...Shadow.sm,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  progressTitle: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },
  progressCount: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    fontWeight: Typography.medium,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: Radius.full,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.secondary,
    borderRadius: Radius.full,
  },
  progressPercent: {
    fontSize: Typography.xs,
    color: Colors.secondary,
    fontWeight: Typography.semibold,
    textAlign: 'right',
  },
  filterWrapper: {
    height: 48,
    marginBottom: Spacing.base,
  },
  filterScroll: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
    alignItems: 'center',
  },
  filterScrollRTL: {
    flexDirection: 'row-reverse',
  },
  filterTag: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterTagActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterTagText: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
  },
  filterTagTextActive: {
    color: Colors.white,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 48,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
    gap: Spacing.base,
  },
  emptyText: {
    fontSize: Typography.base,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionLabel: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
    ...Shadow.sm,
  },
  checkItemDone: {
    opacity: 0.72,
  },
  checkCircle: {
    width: 24,
    alignItems: 'center',
  },
  checkContent: {
    flex: 1,
  },
  checkTitle: {
    fontSize: Typography.base,
    fontWeight: Typography.medium,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  checkTitleDone: {
    textDecorationLine: 'line-through',
    color: Colors.textMuted,
  },
  checkMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  checkDue: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    flex: 1,
  },
  checkCategory: {
    backgroundColor: Colors.primaryLight + '40',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
  checkCategoryText: {
    fontSize: Typography.xs,
    color: Colors.primary,
    fontWeight: Typography.medium,
  },
  deleteBtn: {
    padding: 4,
    borderRadius: Radius.sm,
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.base,
    paddingTop: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  cancelText: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
  },
  modalTitle: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.base,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  submitText: {
    fontSize: Typography.base,
    color: Colors.white,
    fontWeight: Typography.semibold,
  },
  modalBody: {
    padding: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  inputLabel: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  taskInput: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    fontSize: Typography.base,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  taskInputError: {
    borderColor: Colors.error,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  errorText: {
    fontSize: Typography.xs,
    color: Colors.error,
    fontWeight: Typography.medium,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  categoryOption: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryOptionActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryOptionText: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
  },
  categoryOptionTextActive: {
    color: Colors.white,
    fontWeight: Typography.semibold,
  },
  saveFullBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.base + 2,
    marginTop: Spacing.xxl,
    ...Shadow.md,
  },
  saveFullBtnText: {
    fontSize: Typography.base,
    color: Colors.white,
    fontWeight: Typography.semibold,
  },
});
