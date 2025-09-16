import { StyleSheet, View, TouchableOpacity, TextInput, Modal, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing, FontSizes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface PostDrawerProps {
  visible: boolean;
  onClose: () => void;
  onPost: (post: { content: string; isAnonymous: boolean; flair?: string }) => void;
}

const flairs = [
  { id: 'stress', label: 'Stress', color: '#E6B85C', emoji: '😰' },
  { id: 'anxiety', label: 'Anxiety', color: '#D67B7B', emoji: '😟' },
  { id: 'depression', label: 'Depression', color: '#8B9DC3', emoji: '😔' },
  { id: 'success', label: 'Success', color: '#8FBC8F', emoji: '🎉' },
  { id: 'support', label: 'Support', color: '#6B9080', emoji: '🤝' },
  { id: 'question', label: 'Question', color: '#A4C3B2', emoji: '❓' },
];

export function PostDrawer({ visible, onClose, onPost }: PostDrawerProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedFlair, setSelectedFlair] = useState<string | undefined>();
  const [showPreview, setShowPreview] = useState(false);

  const handlePost = () => {
    if (content.trim()) {
      onPost({ content: content.trim(), isAnonymous, flair: selectedFlair });
      setContent('');
      setSelectedFlair(undefined);
      setIsAnonymous(false);
      onClose();
    }
  };

  const renderMarkdown = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('# ')) {
        return (
          <ThemedText key={index} style={[styles.previewH1, { color: colors.text }]}>
            {line.replace('# ', '')}
          </ThemedText>
        );
      }
      if (line.startsWith('## ')) {
        return (
          <ThemedText key={index} style={[styles.previewH2, { color: colors.text }]}>
            {line.replace('## ', '')}
          </ThemedText>
        );
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <ThemedText key={index} style={[styles.previewBold, { color: colors.text }]}>
            {line.replace(/\*\*/g, '')}
          </ThemedText>
        );
      }
      if (line.startsWith('*') && line.endsWith('*')) {
        return (
          <ThemedText key={index} style={[styles.previewItalic, { color: colors.textSecondary }]}>
            {line.replace(/\*/g, '')}
          </ThemedText>
        );
      }
      return (
        <ThemedText key={index} style={[styles.previewText, { color: colors.text }]}>
          {line}
        </ThemedText>
      );
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={onClose}>
            <ThemedText style={[styles.cancelText, { color: colors.textSecondary }]}>
              Cancel
            </ThemedText>
          </TouchableOpacity>
          
          <ThemedText style={[styles.title, { color: colors.text }]}>
            New Post
          </ThemedText>
          
          <TouchableOpacity 
            onPress={handlePost}
            disabled={!content.trim()}
            style={[
              styles.postButton, 
              { 
                backgroundColor: content.trim() ? colors.primary : colors.border,
                opacity: content.trim() ? 1 : 0.5 
              }
            ]}
          >
            <ThemedText style={styles.postButtonText}>Post</ThemedText>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Anonymous Toggle */}
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <View style={styles.anonymousRow}>
              <View style={styles.anonymousInfo}>
                <Ionicons name="eye-off" size={20} color={colors.icon} />
                <ThemedText style={[styles.anonymousLabel, { color: colors.text }]}>
                  Post Anonymously
                </ThemedText>
              </View>
              <Switch
                value={isAnonymous}
                onValueChange={setIsAnonymous}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={isAnonymous ? colors.primary : colors.icon}
              />
            </View>
            <ThemedText style={[styles.anonymousDesc, { color: colors.textSecondary }]}>
              Your identity will be hidden from other users
            </ThemedText>
          </View>

          {/* Flair Selection */}
          <View style={styles.section}>
            <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
              Add Flair (Optional)
            </ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.flairScroll}>
              {flairs.map((flair) => (
                <TouchableOpacity
                  key={flair.id}
                  style={[
                    styles.flairChip,
                    {
                      backgroundColor: selectedFlair === flair.id ? flair.color + '20' : colors.surface,
                      borderColor: selectedFlair === flair.id ? flair.color : colors.border,
                    }
                  ]}
                  onPress={() => setSelectedFlair(selectedFlair === flair.id ? undefined : flair.id)}
                >
                  <ThemedText style={styles.flairEmoji}>{flair.emoji}</ThemedText>
                  <ThemedText style={[
                    styles.flairText,
                    { color: selectedFlair === flair.id ? flair.color : colors.text }
                  ]}>
                    {flair.label}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Content Input */}
          <View style={styles.section}>
            <View style={styles.inputHeader}>
              <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
                What's on your mind?
              </ThemedText>
              <TouchableOpacity onPress={() => setShowPreview(!showPreview)}>
                <ThemedText style={[styles.previewToggle, { color: colors.primary }]}>
                  {showPreview ? 'Edit' : 'Preview'}
                </ThemedText>
              </TouchableOpacity>
            </View>

            {showPreview ? (
              <View style={[styles.previewContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                {content ? renderMarkdown(content) : (
                  <ThemedText style={[styles.previewPlaceholder, { color: colors.textSecondary }]}>
                    Nothing to preview yet...
                  </ThemedText>
                )}
              </View>
            ) : (
              <TextInput
                style={[
                  styles.textInput,
                  { 
                    backgroundColor: colors.surface, 
                    borderColor: colors.border,
                    color: colors.text 
                  }
                ]}
                placeholder="Share your thoughts, ask questions, or offer support...

You can use markdown:
# Heading
## Subheading  
**Bold text**
*Italic text*"
                placeholderTextColor={colors.textSecondary}
                value={content}
                onChangeText={setContent}
                multiline
                textAlignVertical="top"
                maxLength={2000}
              />
            )}

            <View style={styles.inputFooter}>
              <ThemedText style={[styles.charCount, { color: colors.textSecondary }]}>
                {content.length}/2000
              </ThemedText>
              <ThemedText style={[styles.markdownHint, { color: colors.textSecondary }]}>
                Markdown supported
              </ThemedText>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
  },
  cancelText: {
    fontSize: FontSizes.base,
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
  },
  postButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
  },
  postButtonText: {
    color: 'white',
    fontSize: FontSizes.base,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: Spacing.md,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  anonymousRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Spacing.sm,
  },
  anonymousInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  anonymousLabel: {
    fontSize: FontSizes.base,
    fontWeight: '500',
  },
  anonymousDesc: {
    fontSize: FontSizes.sm,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  flairScroll: {
    marginBottom: Spacing.sm,
  },
  flairChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginRight: Spacing.sm,
    gap: 4,
  },
  flairEmoji: {
    fontSize: 16,
  },
  flairText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
  },
  inputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  previewToggle: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  textInput: {
    borderWidth: 1,
    borderRadius: Spacing.sm,
    padding: Spacing.md,
    fontSize: FontSizes.base,
    minHeight: 200,
    lineHeight: 22,
  },
  previewContainer: {
    borderWidth: 1,
    borderRadius: Spacing.sm,
    padding: Spacing.md,
    minHeight: 200,
    gap: Spacing.sm,
  },
  previewPlaceholder: {
    fontSize: FontSizes.base,
    fontStyle: 'italic',
  },
  previewH1: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    lineHeight: FontSizes.xl * 1.3,
    marginVertical: Spacing.xs,
  },
  previewH2: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    lineHeight: FontSizes.lg * 1.3,
    marginVertical: Spacing.xs,
  },
  previewBold: {
    fontSize: FontSizes.base,
    fontWeight: '700',
  },
  previewItalic: {
    fontSize: FontSizes.base,
    fontStyle: 'italic',
  },
  previewText: {
    fontSize: FontSizes.base,
    lineHeight: 22,
  },
  inputFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  charCount: {
    fontSize: FontSizes.xs,
  },
  markdownHint: {
    fontSize: FontSizes.xs,
  },
});