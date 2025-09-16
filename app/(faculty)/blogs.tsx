import {
  StyleSheet,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaWrapper } from "@/components/safe-area-wrapper";
import { Colors, Spacing, FontSizes, Screen } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const mockBlogs = [
  {
    id: "1",
    title: "Managing Academic Stress",
    excerpt:
      "Practical strategies for students dealing with academic pressure...",
    author: "Dr. Sarah Wilson",
    date: "2024-01-15",
    readTime: "5 min read",
  },
  {
    id: "2",
    title: "Building Healthy Sleep Habits",
    excerpt:
      "The importance of sleep for mental health and academic performance...",
    author: "Dr. Michael Chen",
    date: "2024-01-12",
    readTime: "3 min read",
  },
];

export default function FacultyBlogs() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const isWeb = Platform.OS === "web" || Screen.isTablet;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");

  const handlePublish = () => {
    console.log("Publishing blog:", { title, content, category });
    setTitle("");
    setContent("");
  };

  const renderBlogCard = (blog: (typeof mockBlogs)[0]) => (
    <View
      key={blog.id}
      style={[
        styles.blogCard,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <ThemedText style={[styles.blogTitle, { color: colors.text }]}>
        {blog.title}
      </ThemedText>
      <ThemedText style={[styles.blogExcerpt, { color: colors.textSecondary }]}>
        {blog.excerpt}
      </ThemedText>
      <View style={styles.blogMeta}>
        <ThemedText style={[styles.blogAuthor, { color: colors.primary }]}>
          {blog.author}
        </ThemedText>
        <ThemedText style={[styles.blogDate, { color: colors.textSecondary }]}>
          {blog.date} • {blog.readTime}
        </ThemedText>
      </View>
    </View>
  );

  if (isWeb) {
    return (
      <SafeAreaWrapper scrollable>
        <View style={styles.header}>
          <ThemedText style={[styles.title, { color: colors.text }]}>
            Create Blog Post
          </ThemedText>
          <ThemedText
            style={[styles.subtitle, { color: colors.textSecondary }]}
          >
            Share wellness insights with students
          </ThemedText>
        </View>

        <View
          style={[
            styles.editorContainer,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <TextInput
            style={[
              styles.titleInput,
              { color: colors.text, borderColor: colors.border },
            ]}
            placeholder="Blog title..."
            placeholderTextColor={colors.icon}
            value={title}
            onChangeText={setTitle}
          />

          <View style={styles.categoryRow}>
            <ThemedText style={[styles.label, { color: colors.text }]}>
              Category:
            </ThemedText>
            <View style={styles.categoryButtons}>
              {["General", "Stress", "Anxiety", "Study Tips", "Wellness"].map(
                (cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryButton,
                      {
                        backgroundColor:
                          category === cat ? colors.primary : colors.background,
                        borderColor: colors.border,
                      },
                    ]}
                    onPress={() => setCategory(cat)}
                  >
                    <ThemedText
                      style={[
                        styles.categoryText,
                        { color: category === cat ? "white" : colors.text },
                      ]}
                    >
                      {cat}
                    </ThemedText>
                  </TouchableOpacity>
                )
              )}
            </View>
          </View>

          <TextInput
            style={[
              styles.contentInput,
              { color: colors.text, borderColor: colors.border },
            ]}
            placeholder="Write your blog content here..."
            placeholderTextColor={colors.icon}
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={[styles.publishButton, { backgroundColor: colors.primary }]}
            onPress={handlePublish}
          >
            <Ionicons name="send" size={20} color="white" />
            <ThemedText style={styles.publishText}>Publish Post</ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.publishedSection}>
          <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
            Published Posts
          </ThemedText>
          {mockBlogs.map(renderBlogCard)}
        </View>
      </SafeAreaWrapper>
    );
  }

  return (
    <SafeAreaWrapper scrollable>
      <View style={styles.header}>
        <ThemedText style={[styles.title, { color: colors.text }]}>
          Published Blogs
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Use desktop/web to create new posts
        </ThemedText>
      </View>

      <View style={styles.mobileNote}>
        <Ionicons name="information-circle" size={24} color={colors.primary} />
        <ThemedText style={[styles.noteText, { color: colors.textSecondary }]}>
          Blog creation is available on desktop/web version
        </ThemedText>
      </View>

      {mockBlogs.map(renderBlogCard)}
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSizes["3xl"],
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: Spacing.sm,
    lineHeight: FontSizes["3xl"] * 1.2,
  },
  subtitle: {
    fontSize: FontSizes.base,
    textAlign: "center",
  },
  editorContainer: {
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  titleInput: {
    fontSize: FontSizes.xl,
    fontWeight: "600",
    borderBottomWidth: 1,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
  },
  categoryRow: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSizes.base,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  categoryButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  categoryButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: FontSizes.sm,
    fontWeight: "500",
  },
  contentInput: {
    fontSize: FontSizes.base,
    borderWidth: 1,
    borderRadius: Spacing.sm,
    padding: Spacing.md,
    height: 200,
    marginBottom: Spacing.md,
  },
  publishButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    gap: Spacing.sm,
  },
  publishText: {
    color: "white",
    fontSize: FontSizes.base,
    fontWeight: "600",
  },
  publishedSection: {
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  mobileNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
    padding: Spacing.md,
  },
  noteText: {
    fontSize: FontSizes.sm,
    flex: 1,
  },
  blogCard: {
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  blogTitle: {
    fontSize: FontSizes.lg,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  blogExcerpt: {
    fontSize: FontSizes.base,
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  blogMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  blogAuthor: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
  },
  blogDate: {
    fontSize: FontSizes.sm,
  },
});
