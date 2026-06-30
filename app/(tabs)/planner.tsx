import React, { useState } from 'react';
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
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useApp } from '@/hooks/useApp';
import { useLanguage } from '@/hooks/useLanguage';

type CategoryKey = 'all' | 'venue' | 'photos' | 'attire' | 'catering' | 'flowers' | 'guests' | 'travel' | 'cake';
const CATEGORY_KEYS: CategoryKey[] = ['all', 'venue', 'photos', 'attire', 'catering', 'flowers', 'guests', 'travel', 'cake'];

// English category names used in data
const EN_CATEGORY_MAP: Record<CategoryKey, string> = {
  all: 'All',
  venue: 'Venue',
  photos: 'Photos',
  attire: 'Attire',
  catering: 'Catering',
  flowers: 'Flowers',
  guests: 'Guests',
  travel: 'Travel',
  cake: 'Cake',
};

export default function PlannerScreen() {
  const insets = useSafeAreaInsets();
  const { checklistItems, toggleChecklistItem, weddingDate, coupleNames } = useApp();
  const { t, isRTL } = useLanguage();
  const [activeFilterKey, setActiveFilterKey] = useState<CategoryKey>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const doneCount = checklistItems.filter(i => i.done).length;
  const totalCount = checklistItems.length;
  const progress = doneCount / totalCount;

  const filtered = activeFilterKey === 'all'
    ? checklistItems
    : checklistItems.filter(i => i.category === EN_CATEGORY_MAP[activeFilterKey]);

  const pendingItems = filtered.filter(i => !i.done);
  const doneItems = filtered.filter(i => i.done);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, isRTL && styles.rowReverse]}>
        <View>
          <Text style={[styles.headerTitle, isRTL && styles.rtlText]}>{t.planner.title}</Text>
          <Text style={[styles.headerSubtitle, isRTL && styles.rtlText]}>{coupleNames} · {weddingDate}</Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.85 }]}
          onPress={() => setShowAddModal(true)}
        >
          <MaterialIcons name="add" size={22} color={Colors.white} />
        </Pressable>
      </View>

      {/* Progress card */}
      <View style={styles.progressCard}>
        <View style={[styles.progressHeader, isRTL && styles.rowReverse]}>
          <Text style={[styles.progressTitle, isRTL && styles.rtlText]}>{t.planner.overallProgress}</Text>
          <Text style={styles.progressCount}>{doneCount}/{totalCount} {t.common.done}</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={[styles.progressPercent, isRTL && styles.rtlText]}>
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
          {CATEGORY_KEYS.map((key) => (
            <Pressable
              key={key}
              style={[styles.filterTag, activeFilterKey === key && styles.filterTagActive]}
              onPress={() => setActiveFilterKey(key)}
            >
              <Text style={[styles.filterTagText, activeFilterKey === key && styles.filterTagTextActive]}>
                {t.planner.categories[key]}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
        {/* Pending items */}
        {pendingItems.length > 0 ? (
          <View style={styles.section}>
            <Text style={[styles.sectionLabel, isRTL && styles.rtlText]}>
              {t.planner.toDo} ({pendingItems.length})
            </Text>
            {pendingItems.map((item) => (
              <Pressable
                key={item.id}
                style={({ pressed }) => [styles.checkItem, isRTL && styles.rowReverse, pressed && { opacity: 0.85 }]}
                onPress={() => toggleChecklistItem(item.id)}
              >
                <View style={styles.checkCircle}>
                  <MaterialIcons name="radio-button-unchecked" size={22} color={Colors.border} />
                </View>
                <View style={styles.checkContent}>
                  <Text style={[styles.checkTitle, isRTL && styles.rtlText]}>{item.title}</Text>
                  <View style={[styles.checkMeta, isRTL && styles.rowReverse]}>
                    <MaterialIcons name="access-time" size={12} color={Colors.textMuted} />
                    <Text style={styles.checkDue}>{item.dueDate}</Text>
                    <View style={styles.checkCategory}>
                      <Text style={styles.checkCategoryText}>{item.category}</Text>
                    </View>
                  </View>
                </View>
              </Pressable>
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
              <Pressable
                key={item.id}
                style={({ pressed }) => [styles.checkItem, styles.checkItemDone, isRTL && styles.rowReverse, pressed && { opacity: 0.85 }]}
                onPress={() => toggleChecklistItem(item.id)}
              >
                <View style={styles.checkCircle}>
                  <MaterialIcons name="check-circle" size={22} color={Colors.secondary} />
                </View>
                <View style={styles.checkContent}>
                  <Text style={[styles.checkTitle, styles.checkTitleDone, isRTL && styles.rtlText]}>{item.title}</Text>
                  <View style={[styles.checkMeta, isRTL && styles.rowReverse]}>
                    <MaterialIcons name="access-time" size={12} color={Colors.textLight} />
                    <Text style={[styles.checkDue, { color: Colors.textLight }]}>{item.dueDate}</Text>
                  </View>
                </View>
                <MaterialIcons name="check" size={16} color={Colors.secondary} />
              </Pressable>
            ))}
          </View>
        ) : null}
      </ScrollView>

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
          <View style={[styles.modalContainer, { paddingTop: insets.top + 16 }]}>
            <View style={[styles.modalHeader, isRTL && styles.rowReverse]}>
              <Pressable onPress={() => setShowAddModal(false)}>
                <Text style={styles.cancelText}>{t.common.cancel}</Text>
              </Pressable>
              <Text style={styles.modalTitle}>{t.planner.addTaskTitle}</Text>
              <Pressable style={styles.submitBtn} onPress={() => setShowAddModal(false)}>
                <Text style={styles.submitText}>{t.common.add}</Text>
              </Pressable>
            </View>
            <View style={styles.modalBody}>
              <Text style={[styles.inputLabel, isRTL && styles.rtlText]}>{t.planner.taskNameLabel}</Text>
              <TextInput
                style={[styles.taskInput, isRTL && styles.rtlText]}
                placeholder={t.planner.taskNamePlaceholder}
                placeholderTextColor={Colors.textMuted}
                value={newTaskTitle}
                onChangeText={setNewTaskTitle}
                autoFocus
                textAlign={isRTL ? 'right' : 'left'}
              />
            </View>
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
    paddingBottom: 32,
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
    opacity: 0.75,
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
});
