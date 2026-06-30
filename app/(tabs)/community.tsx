import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useApp } from '@/hooks/useApp';
import { useAlert } from '@/template';
import { useLanguage } from '@/hooks/useLanguage';

export default function CommunityScreen() {
  const insets = useSafeAreaInsets();
  const { posts, toggleLikePost, addPost } = useApp();
  const { showAlert } = useAlert();
  const { t, isRTL } = useLanguage();
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');

  const handleSubmitPost = () => {
    if (newPostContent.trim().length === 0) {
      showAlert(t.community.oops, t.community.writeFirst);
      return;
    }
    addPost({
      author: 'You',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      date: 'Just now',
      content: newPostContent.trim(),
      image: '',
      category: 'General',
    });
    setNewPostContent('');
    setShowNewPost(false);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, isRTL && styles.rowReverse]}>
        <Text style={[styles.headerTitle, isRTL && styles.rtlText]}>{t.community.title}</Text>
        <Pressable
          style={({ pressed }) => [styles.newPostBtn, isRTL && styles.rowReverse, pressed && { opacity: 0.85 }]}
          onPress={() => setShowNewPost(true)}
        >
          <MaterialIcons name="add" size={18} color={Colors.white} />
          <Text style={styles.newPostBtnText}>{t.community.newPost}</Text>
        </Pressable>
      </View>

      {/* Community banner */}
      <View style={[styles.banner, isRTL && styles.rowReverse]}>
        <MaterialIcons name="people" size={20} color={Colors.primary} />
        <Text style={[styles.bannerText, isRTL && styles.rtlText]}>{t.community.bannerText}</Text>
      </View>

      {/* Posts */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            {/* Post header */}
            <View style={[styles.postHeader, isRTL && styles.rowReverse]}>
              <Image
                source={{ uri: item.authorAvatar }}
                style={[styles.avatar, isRTL ? { marginRight: 0, marginLeft: Spacing.sm } : undefined]}
                contentFit="cover"
                transition={100}
              />
              <View style={styles.postHeaderInfo}>
                <Text style={[styles.postAuthor, isRTL && styles.rtlText]}>{item.author}</Text>
                <View style={[styles.postMeta, isRTL && styles.rowReverse]}>
                  <Text style={styles.postDate}>{item.date}</Text>
                  {item.category ? (
                    <View style={styles.categoryChip}>
                      <Text style={styles.categoryChipText}>{item.category}</Text>
                    </View>
                  ) : null}
                </View>
              </View>
              <Pressable style={styles.moreBtn}>
                <MaterialIcons name="more-horiz" size={20} color={Colors.textMuted} />
              </Pressable>
            </View>

            {/* Post content */}
            <Text style={[styles.postContent, isRTL && styles.rtlText]}>{item.content}</Text>

            {/* Post image */}
            {item.image ? (
              <Image
                source={{ uri: item.image }}
                style={styles.postImage}
                contentFit="cover"
                transition={200}
              />
            ) : null}

            {/* Post actions */}
            <View style={[styles.postActions, isRTL && styles.rowReverse]}>
              <Pressable
                style={[styles.actionBtn, item.liked && styles.actionBtnActive, isRTL && styles.rowReverse]}
                onPress={() => toggleLikePost(item.id)}
              >
                <MaterialIcons
                  name={item.liked ? 'favorite' : 'favorite-border'}
                  size={18}
                  color={item.liked ? Colors.primary : Colors.textMuted}
                />
                <Text style={[styles.actionText, item.liked && styles.actionTextActive]}>
                  {item.likes}
                </Text>
              </Pressable>
              <Pressable style={[styles.actionBtn, isRTL && styles.rowReverse]}>
                <MaterialIcons name="chat-bubble-outline" size={18} color={Colors.textMuted} />
                <Text style={styles.actionText}>{item.comments}</Text>
              </Pressable>
              <Pressable style={[styles.actionBtn, isRTL && styles.rowReverse]}>
                <MaterialIcons name="share" size={18} color={Colors.textMuted} />
                <Text style={styles.actionText}>{t.common.share}</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      {/* New Post Modal */}
      <Modal
        visible={showNewPost}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowNewPost(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <View style={[styles.modalContainer, { paddingTop: insets.top + 16 }]}>
            <View style={[styles.modalHeader, isRTL && styles.rowReverse]}>
              <Pressable onPress={() => setShowNewPost(false)}>
                <Text style={styles.cancelText}>{t.common.cancel}</Text>
              </Pressable>
              <Text style={styles.modalTitle}>{t.community.newPostTitle}</Text>
              <Pressable
                style={({ pressed }) => [styles.submitBtn, pressed && { opacity: 0.8 }]}
                onPress={handleSubmitPost}
              >
                <Text style={styles.submitText}>{t.community.newPost}</Text>
              </Pressable>
            </View>
            <View style={[styles.modalBody, isRTL && styles.rowReverse]}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' }}
                style={styles.modalAvatar}
                contentFit="cover"
              />
              <TextInput
                style={[styles.postInput, isRTL && styles.rtlText]}
                placeholder={t.community.postPlaceholder}
                placeholderTextColor={Colors.textMuted}
                multiline
                value={newPostContent}
                onChangeText={setNewPostContent}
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
    alignItems: 'center',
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
  },
  newPostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  newPostBtnText: {
    fontSize: Typography.sm,
    color: Colors.white,
    fontWeight: Typography.semibold,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginHorizontal: Spacing.xl,
    backgroundColor: Colors.primaryLight + '30',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
    marginBottom: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
  },
  bannerText: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.base,
    paddingBottom: 32,
  },
  postCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    ...Shadow.sm,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: Spacing.sm,
  },
  postHeaderInfo: {
    flex: 1,
  },
  postAuthor: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  postDate: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  categoryChip: {
    backgroundColor: Colors.primaryLight + '40',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
  categoryChipText: {
    fontSize: Typography.xs,
    color: Colors.primary,
    fontWeight: Typography.medium,
  },
  moreBtn: {
    padding: 4,
  },
  postContent: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: Radius.md,
    marginBottom: Spacing.sm,
  },
  postActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    paddingTop: Spacing.sm,
    gap: Spacing.lg,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionBtnActive: {},
  actionText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    fontWeight: Typography.medium,
  },
  actionTextActive: {
    color: Colors.primary,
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
    flexDirection: 'row',
    padding: Spacing.xl,
    gap: Spacing.base,
  },
  modalAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  postInput: {
    flex: 1,
    fontSize: Typography.base,
    color: Colors.textPrimary,
    lineHeight: 22,
    minHeight: 100,
    textAlignVertical: 'top',
  },
});
