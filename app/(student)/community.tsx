import {
  StyleSheet,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { router } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaWrapper } from "@/components/safe-area-wrapper";
import { PostDrawer } from "@/components/post-drawer";
import { Colors, Spacing, FontSizes } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const communityPosts = [
  {
    id: "1",
    author: "Alex M.",
    content:
      "Just finished my first counseling session and feeling so much better! The faculty here are amazing. 💚",
    timestamp: "2 hours ago",
    likes: 12,
    comments: 3,
    mood: "😊",
    isLiked: false,
  },
  {
    id: "2",
    author: "Sarah K.",
    content:
      "Anyone else struggling with exam stress? Looking for study buddies for the upcoming finals. 📚",
    timestamp: "5 hours ago",
    likes: 8,
    comments: 7,
    mood: "😰",
    isLiked: true,
  },
  {
    id: "3",
    author: "Mike R.",
    content:
      "Meditation session today was incredible! Feeling so centered and peaceful. 🧘‍♂️",
    timestamp: "1 day ago",
    likes: 15,
    comments: 2,
    mood: "😌",
    isLiked: false,
  },
];

const blogPosts = [
  {
    id: "1",
    title: "Managing Exam Anxiety",
    excerpt:
      "Quick techniques to stay calm during stressful periods and maintain focus...",
    author: "Dr. Sarah Wilson",
    date: "Today",
    readTime: "3 min",
    category: "Stress",
    likes: 24,
    isBookmarked: false,
    image: "📚",
  },
  {
    id: "2",
    title: "Better Sleep, Better You",
    excerpt:
      "Simple habits that can transform your sleep quality and mental clarity...",
    author: "Dr. Michael Chen",
    date: "Yesterday",
    readTime: "2 min",
    category: "Wellness",
    likes: 18,
    isBookmarked: true,
    image: "😴",
  },
  {
    id: "3",
    title: "Building Confidence",
    excerpt:
      "Practical steps to overcome self-doubt and build lasting self-esteem...",
    author: "Dr. Emily Rodriguez",
    date: "2 days ago",
    readTime: "4 min",
    category: "Growth",
    likes: 31,
    isBookmarked: false,
    image: "💪",
  },
];

export default function CommunityScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const [activeTab, setActiveTab] = useState("community");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState(communityPosts);
  const [blogs, setBlogs] = useState(blogPosts);
  const [showPostDrawer, setShowPostDrawer] = useState(false);

  const handleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleBookmark = (blogId: string) => {
    setBlogs((prev) =>
      prev.map((blog) =>
        blog.id === blogId
          ? { ...blog, isBookmarked: !blog.isBookmarked }
          : blog
      )
    );
  };

  const handleNewPost = (newPost: {
    content: string;
    isAnonymous: boolean;
    flair?: string;
  }) => {
    const post = {
      id: Date.now().toString(),
      author: newPost.isAnonymous ? "Anonymous" : "You",
      content: newPost.content,
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      mood: "😊",
      isLiked: false,
      flair: newPost.flair,
    };
    setPosts((prev) => [post, ...prev]);
  };

  const renderCommunityPost = (post: (typeof posts)[0]) => (
    <View
      key={post.id}
      style={[
        styles.postCard,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.postHeader}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <ThemedText style={styles.avatarText}>{post.author[0]}</ThemedText>
        </View>
        <View style={styles.postInfo}>
          <View style={styles.nameRow}>
            <ThemedText style={[styles.authorName, { color: colors.text }]}>
              {post.author}
            </ThemedText>
            <ThemedText style={styles.moodEmoji}>{post.mood}</ThemedText>
          </View>
          <ThemedText
            style={[styles.timestamp, { color: colors.textSecondary }]}
          >
            {post.timestamp}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={[styles.postContent, { color: colors.text }]}>
        {post.content}
      </ThemedText>

      <View style={styles.postActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleLike(post.id)}
        >
          <Ionicons
            name={post.isLiked ? "heart" : "heart-outline"}
            size={20}
            color={post.isLiked ? colors.error : colors.icon}
          />
          <ThemedText
            style={[styles.actionText, { color: colors.textSecondary }]}
          >
            {post.likes}
          </ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={20} color={colors.icon} />
          <ThemedText
            style={[styles.actionText, { color: colors.textSecondary }]}
          >
            {post.comments}
          </ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share-outline" size={20} color={colors.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderBlogPost = (blog: (typeof blogs)[0]) => (
    <TouchableOpacity
      key={blog.id}
      style={[
        styles.blogCard,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
      onPress={() => router.push(`/blog/${blog.id}` as any)}
    >
      <View style={styles.blogImageContainer}>
        <ThemedText style={styles.blogEmoji}>{blog.image}</ThemedText>
        <TouchableOpacity
          style={styles.bookmarkButton}
          onPress={() => handleBookmark(blog.id)}
        >
          <Ionicons
            name={blog.isBookmarked ? "bookmark" : "bookmark-outline"}
            size={20}
            color={blog.isBookmarked ? colors.primary : colors.icon}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.blogContent}>
        <View style={styles.blogHeader}>
          <View
            style={[
              styles.categoryTag,
              { backgroundColor: colors.primary + "15" },
            ]}
          >
            <ThemedText
              style={[styles.categoryText, { color: colors.primary }]}
            >
              {blog.category}
            </ThemedText>
          </View>
          <ThemedText
            style={[styles.blogDate, { color: colors.textSecondary }]}
          >
            {blog.date}
          </ThemedText>
        </View>

        <ThemedText style={[styles.blogTitle, { color: colors.text }]}>
          {blog.title}
        </ThemedText>

        <ThemedText
          style={[styles.blogExcerpt, { color: colors.textSecondary }]}
        >
          {blog.excerpt}
        </ThemedText>

        <View style={styles.blogFooter}>
          <ThemedText style={[styles.blogAuthor, { color: colors.primary }]}>
            {blog.author}
          </ThemedText>
          <View style={styles.blogMeta}>
            <ThemedText
              style={[styles.readTime, { color: colors.textSecondary }]}
            >
              {blog.readTime}
            </ThemedText>
            <Ionicons name="heart" size={14} color={colors.error} />
            <ThemedText
              style={[styles.likesText, { color: colors.textSecondary }]}
            >
              {blog.likes}
            </ThemedText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaWrapper scrollable>
      <View style={styles.header}>
        <ThemedText style={[styles.title, { color: colors.text }]}>
          Community & Blogs
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Connect with peers and read wellness content
        </ThemedText>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            {
              backgroundColor:
                activeTab === "community" ? colors.primary : colors.surface,
              borderColor: colors.border,
            },
          ]}
          onPress={() => setActiveTab("community")}
        >
          <Ionicons
            name="people"
            size={20}
            color={activeTab === "community" ? "white" : colors.text}
          />
          <ThemedText
            style={[
              styles.tabText,
              { color: activeTab === "community" ? "white" : colors.text },
            ]}
          >
            Community
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            {
              backgroundColor:
                activeTab === "blogs" ? colors.primary : colors.surface,
              borderColor: colors.border,
            },
          ]}
          onPress={() => setActiveTab("blogs")}
        >
          <Ionicons
            name="book"
            size={20}
            color={activeTab === "blogs" ? "white" : colors.text}
          />
          <ThemedText
            style={[
              styles.tabText,
              { color: activeTab === "blogs" ? "white" : colors.text },
            ]}
          >
            Blogs
          </ThemedText>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Ionicons name="search" size={20} color={colors.icon} />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder={
            activeTab === "community" ? "Search posts..." : "Search blogs..."
          }
          placeholderTextColor={colors.icon}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Content */}
      {activeTab === "community" ? (
        <View style={styles.content}>
          <View style={styles.createPost}>
            <TouchableOpacity
              style={[styles.createButton, { backgroundColor: colors.primary }]}
              onPress={() => setShowPostDrawer(true)}
            >
              <Ionicons name="add" size={20} color="white" />
              <ThemedText style={styles.createText}>
                How are you feeling? 💭
              </ThemedText>
            </TouchableOpacity>
          </View>
          {posts.map(renderCommunityPost)}
        </View>
      ) : (
        <View style={styles.content}>{blogs.map(renderBlogPost)}</View>
      )}
      <PostDrawer
        visible={showPostDrawer}
        onClose={() => setShowPostDrawer(false)}
        onPost={handleNewPost}
      />
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    marginBottom: Spacing.lg,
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
  tabContainer: {
    flexDirection: "row",
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  tabText: {
    fontSize: FontSizes.base,
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.base,
    paddingVertical: Spacing.xs,
  },
  content: {
    flex: 1,
  },
  createPost: {
    marginBottom: Spacing.md,
  },
  createButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    gap: Spacing.sm,
  },
  createText: {
    color: "white",
    fontSize: FontSizes.base,
    fontWeight: "600",
  },
  postCard: {
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
    boxShadow: "0px 1px 3px rgba(0,0,0,0.1)",
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.sm,
  },
  avatarText: {
    color: "white",
    fontSize: FontSizes.base,
    fontWeight: "700",
  },
  postInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  authorName: {
    fontSize: FontSizes.base,
    fontWeight: "600",
  },
  moodEmoji: {
    fontSize: 16,
  },
  timestamp: {
    fontSize: FontSizes.sm,
  },
  postContent: {
    fontSize: FontSizes.base,
    lineHeight: 24,
    marginBottom: Spacing.md,
  },
  postActions: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  actionText: {
    fontSize: FontSizes.sm,
  },
  blogCard: {
    borderRadius: Spacing.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
    overflow: "hidden",
    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
  },
  blogImageContainer: {
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  blogEmoji: {
    fontSize: 32,
  },
  bookmarkButton: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    padding: Spacing.xs,
  },
  blogContent: {
    padding: Spacing.md,
  },
  blogHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  categoryTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Spacing.sm,
  },
  categoryText: {
    fontSize: FontSizes.xs,
    fontWeight: "600",
  },
  blogMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  likesText: {
    fontSize: FontSizes.xs,
  },
  readTime: {
    fontSize: FontSizes.xs,
  },
  blogTitle: {
    fontSize: FontSizes.lg,
    fontWeight: "700",
    marginBottom: Spacing.sm,
    lineHeight: 24,
  },
  blogExcerpt: {
    fontSize: FontSizes.sm,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  blogFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  blogAuthor: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
  },
  blogDate: {
    fontSize: FontSizes.xs,
  },
});
