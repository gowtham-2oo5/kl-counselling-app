import { StyleSheet, View, TouchableOpacity, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState, useRef } from "react";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaWrapper } from "@/components/safe-area-wrapper";
import { ActionCard } from "@/components/action-card";
import {
  Colors,
  Spacing,
  FontSizes,
  CommonStyles,
  Screen,
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function StudentDashboard() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const moodOptions = [
    { icon: "happy", color: colors.success, label: "Great", emoji: "😊" },
    { icon: "thumbs-up", color: colors.primary, label: "Okay", emoji: "👍" },
    { icon: "sad", color: colors.secondary, label: "Low", emoji: "😔" },
    { icon: "warning", color: colors.warning, label: "Anxious", emoji: "😰" },
    { icon: "moon", color: colors.icon, label: "Tired", emoji: "😴" },
  ];

  const handleMoodSelect = (index: number) => {
    setSelectedMood(index);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        duration: 100,
        toValue: 0.95,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        duration: 100,
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <SafeAreaWrapper scrollable>
      <View style={styles.header}>
        <View style={[styles.welcomeCard, { backgroundColor: colors.primary }]}>
          <ThemedText style={styles.welcome}>Good Morning! 🌅</ThemedText>
          <ThemedText style={styles.subtitle}>
            How are you feeling today?
          </ThemedText>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
          Quick Mood Check
        </ThemedText>
        <View style={styles.moodContainer}>
          {moodOptions.map((mood, index) => (
            <Animated.View
              key={index}
              style={{
                transform: [{ scale: selectedMood === index ? scaleAnim : 1 }],
              }}
            >
              <TouchableOpacity
                style={[
                  styles.moodButton,
                  {
                    backgroundColor:
                      selectedMood === index ? mood.color : colors.surface,
                    borderColor:
                      selectedMood === index ? mood.color : colors.border,
                    borderWidth: selectedMood === index ? 2 : 1,
                  },
                ]}
                onPress={() => handleMoodSelect(index)}
                accessibilityLabel={`Feeling ${mood.label}`}
                accessibilityRole="button"
              >
                <ThemedText style={styles.moodEmoji}>{mood.emoji}</ThemedText>
                <ThemedText
                  style={[
                    styles.moodLabel,
                    {
                      color:
                        selectedMood === index ? "white" : colors.textSecondary,
                    },
                  ]}
                >
                  {mood.label}
                </ThemedText>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
          Quick Actions
        </ThemedText>

        <ActionCard
          icon="chatbubbles"
          title="Book Counseling"
          subtitle="3 mentors available now"
          variant="primary"
          onPress={() => router.push("/(student)/counseling")}
        />

        <ActionCard
          icon="analytics"
          title="Wellness Check"
          subtitle="Quick 2-min assessment"
          onPress={() => router.push("/(student)/wellness")}
        />

        <ActionCard
          icon="book"
          title="Daily Read"
          subtitle="Managing exam stress"
          onPress={() => router.push("/(student)/community")}
        />
      </View>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.lg,
  },
  welcomeCard: {
    padding: Spacing.lg,
    borderRadius: Spacing.md,
    alignItems: "center",
  },
  welcome: {
    fontSize: FontSizes["2xl"],
    fontWeight: "bold",
    color: "white",
    marginBottom: Spacing.xs,
    textAlign: "center",
    lineHeight: FontSizes["2xl"] * 1.2,
  },
  subtitle: {
    fontSize: FontSizes.base,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: "600",
    marginBottom: Spacing.md,
    lineHeight: FontSizes.xl * 1.2,
  },
  moodContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.sm,
  },
  moodButton: {
    alignItems: "center",
    padding: Spacing.sm,
    borderRadius: Spacing.md,
    minWidth: 65,
    minHeight: 65,
    justifyContent: "center",
    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
    // height: 85,
  },
  moodEmoji: {
    fontSize: 20,
    marginBottom: Spacing.xs,
  },
  moodLabel: {
    fontSize: FontSizes.xs,
    fontWeight: "600",
    textAlign: "center",
  },
});
