import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaWrapper } from '@/components/safe-area-wrapper';
import { Colors, Spacing, FontSizes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const blogContent = {
  '1': {
    title: 'Managing Exam Anxiety',
    author: 'Dr. Sarah Wilson',
    date: 'Today',
    readTime: '3 min',
    category: 'Stress',
    content: `# Managing Exam Anxiety

Exam periods can be overwhelming, but with the right strategies, you can maintain your calm and perform at your best.

## Quick Techniques

**Before the exam:**
- Deep breathing exercises (4-7-8 technique)
- Positive visualization
- Light physical activity

**During the exam:**
- Read all questions first
- Start with easier questions
- Take mini breaks to breathe

## Long-term Strategies

Regular study schedules and self-care routines are your best defense against exam anxiety. Remember, it's normal to feel nervous - the key is managing those feelings effectively.

*Remember: You've prepared for this. Trust yourself.*`,
    likes: 24,
    isBookmarked: false
  },
  '2': {
    title: 'Better Sleep, Better You',
    author: 'Dr. Michael Chen',
    date: 'Yesterday',
    readTime: '2 min',
    category: 'Wellness',
    content: `# Better Sleep, Better You

Quality sleep is fundamental to mental health and academic performance.

## Sleep Hygiene Basics

- Consistent sleep schedule
- Cool, dark room
- No screens 1 hour before bed
- Comfortable mattress and pillows

## Common Mistakes

Many students sacrifice sleep for study time, but this actually reduces learning efficiency. A well-rested mind absorbs and retains information much better.

*Aim for 7-9 hours of quality sleep each night.*`,
    likes: 18,
    isBookmarked: true
  }
};

export default function BlogPost() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  
  const blog = blogContent[id as keyof typeof blogContent];
  
  if (!blog) {
    return (
      <SafeAreaWrapper>
        <View style={styles.errorContainer}>
          <ThemedText style={[styles.errorText, { color: colors.textSecondary }]}>
            Blog post not found
          </ThemedText>
        </View>
      </SafeAreaWrapper>
    );
  }

  return (
    <SafeAreaWrapper>
      <View style={styles.header}>
        <TouchableOpacity 
          style={[styles.backButton, { backgroundColor: colors.surface }]}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        
        <View style={styles.headerActions}>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.surface }]}>
            <Ionicons name="bookmark-outline" size={20} color={colors.icon} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.surface }]}>
            <Ionicons name="share-outline" size={20} color={colors.icon} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.categoryTag, { backgroundColor: colors.primary + '15' }]}>
          <ThemedText style={[styles.categoryText, { color: colors.primary }]}>
            {blog.category}
          </ThemedText>
        </View>

        <ThemedText style={[styles.title, { color: colors.text }]}>
          {blog.title}
        </ThemedText>

        <View style={styles.meta}>
          <ThemedText style={[styles.author, { color: colors.primary }]}>
            {blog.author}
          </ThemedText>
          <ThemedText style={[styles.date, { color: colors.textSecondary }]}>
            {blog.date} • {blog.readTime}
          </ThemedText>
        </View>

        <View style={styles.articleContent}>
          {blog.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('# ')) {
              return (
                <ThemedText key={index} style={[styles.h1, { color: colors.text }]}>
                  {paragraph.replace('# ', '')}
                </ThemedText>
              );
            }
            if (paragraph.startsWith('## ')) {
              return (
                <ThemedText key={index} style={[styles.h2, { color: colors.text }]}>
                  {paragraph.replace('## ', '')}
                </ThemedText>
              );
            }
            if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
              return (
                <ThemedText key={index} style={[styles.bold, { color: colors.text }]}>
                  {paragraph.replace(/\*\*/g, '')}
                </ThemedText>
              );
            }
            if (paragraph.startsWith('*') && paragraph.endsWith('*')) {
              return (
                <ThemedText key={index} style={[styles.italic, { color: colors.textSecondary }]}>
                  {paragraph.replace(/\*/g, '')}
                </ThemedText>
              );
            }
            if (paragraph.startsWith('- ')) {
              return (
                <View key={index} style={styles.listItem}>
                  <ThemedText style={[styles.bullet, { color: colors.primary }]}>•</ThemedText>
                  <ThemedText style={[styles.listText, { color: colors.text }]}>
                    {paragraph.replace('- ', '')}
                  </ThemedText>
                </View>
              );
            }
            return (
              <ThemedText key={index} style={[styles.paragraph, { color: colors.text }]}>
                {paragraph}
              </ThemedText>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
  },
  content: {
    flex: 1,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Spacing.sm,
    marginBottom: Spacing.md,
  },
  categoryText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  title: {
    fontSize: FontSizes['3xl'],
    fontWeight: '700',
    lineHeight: FontSizes['3xl'] * 1.2,
    marginBottom: Spacing.md,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  author: {
    fontSize: FontSizes.base,
    fontWeight: '600',
  },
  date: {
    fontSize: FontSizes.sm,
  },
  articleContent: {
    gap: Spacing.md,
  },
  h1: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    lineHeight: FontSizes['2xl'] * 1.3,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  h2: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    lineHeight: FontSizes.xl * 1.3,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  paragraph: {
    fontSize: FontSizes.base,
    lineHeight: 24,
  },
  bold: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    lineHeight: 24,
  },
  italic: {
    fontSize: FontSizes.base,
    fontStyle: 'italic',
    lineHeight: 24,
    textAlign: 'center',
    marginVertical: Spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginLeft: Spacing.md,
  },
  bullet: {
    fontSize: FontSizes.base,
    marginRight: Spacing.sm,
    marginTop: 2,
  },
  listText: {
    fontSize: FontSizes.base,
    lineHeight: 24,
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: FontSizes.base,
  },
});