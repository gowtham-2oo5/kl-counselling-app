import { StyleSheet, View, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaWrapper } from "@/components/safe-area-wrapper";
import { ActionCard } from "@/components/action-card";
import { Colors, Spacing, FontSizes, CommonStyles } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const todaysSessions = [
  {
    id: "1",
    student: "Alex Johnson",
    time: "10:30 AM",
    type: "Video",
    topic: "Anxiety management",
    status: "upcoming",
  },
  {
    id: "2",
    student: "Sarah Kim",
    time: "2:00 PM",
    type: "Chat",
    topic: "Academic stress",
    status: "upcoming",
  },
  {
    id: "3",
    student: "Mike Rodriguez",
    time: "4:30 PM",
    type: "Video",
    topic: "Depression support",
    status: "pending",
  },
];

const weeklyStats = {
  totalSessions: 24,
  completedSessions: 18,
  pendingRequests: 12,
  availableSlots: 8,
  rating: 4.9,
  responseTime: "< 2 hours",
};

export default function FacultyDashboard() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const [availabilityStatus, setAvailabilityStatus] = useState<
    "available" | "busy" | "offline"
  >("available");

  return (
    <SafeAreaWrapper scrollable>
      <View style={[styles.headerCard, { backgroundColor: colors.primary }]}>
        <View style={styles.headerContent}>
          <ThemedText style={styles.welcome}>
            Good morning, Dr. Smith! 👋
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            You have {todaysSessions.length} sessions scheduled today
          </ThemedText>
        </View>
        <TouchableOpacity
          style={[
            styles.statusButton,
            {
              backgroundColor:
                availabilityStatus === "available"
                  ? colors.success
                  : colors.warning,
            },
          ]}
          onPress={() =>
            setAvailabilityStatus(
              availabilityStatus === "available" ? "busy" : "available"
            )
          }
        >
          <Ionicons
            name={
              availabilityStatus === "available" ? "checkmark-circle" : "time"
            }
            size={16}
            color="white"
          />
          <ThemedText style={styles.statusText}>
            {availabilityStatus === "available" ? "Available" : "Busy"}
          </ThemedText>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.statsScroll}
      >
        <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
          <Ionicons name="calendar" size={20} color={colors.primary} />
          <ThemedText style={[styles.statNumber, { color: colors.text }]}>
            {weeklyStats.totalSessions}
          </ThemedText>
          <ThemedText
            style={[styles.statLabel, { color: colors.textSecondary }]}
          >
            This Week
          </ThemedText>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
          <Ionicons name="hourglass" size={20} color={colors.warning} />
          <ThemedText style={[styles.statNumber, { color: colors.text }]}>
            {weeklyStats.pendingRequests}
          </ThemedText>
          <ThemedText
            style={[styles.statLabel, { color: colors.textSecondary }]}
          >
            Pending
          </ThemedText>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
          <Ionicons name="star" size={20} color={colors.success} />
          <ThemedText style={[styles.statNumber, { color: colors.text }]}>
            {weeklyStats.rating}
          </ThemedText>
          <ThemedText
            style={[styles.statLabel, { color: colors.textSecondary }]}
          >
            Rating
          </ThemedText>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
          <Ionicons name="time" size={20} color={colors.primary} />
          <ThemedText style={[styles.statNumber, { color: colors.text }]}>
            {weeklyStats.availableSlots}
          </ThemedText>
          <ThemedText
            style={[styles.statLabel, { color: colors.textSecondary }]}
          >
            Open Slots
          </ThemedText>
        </View>
      </ScrollView>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
            Today's Sessions
          </ThemedText>
          <TouchableOpacity
            onPress={() => router.push("/(faculty)/appointments")}
          >
            <ThemedText style={[styles.viewAllText, { color: colors.primary }]}>
              View All
            </ThemedText>
          </TouchableOpacity>
        </View>

        {todaysSessions.slice(0, 2).map((session) => (
          <View
            key={session.id}
            style={[
              styles.sessionCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.sessionInfo}>
              <View style={styles.sessionHeader}>
                <ThemedText
                  style={[styles.sessionStudent, { color: colors.text }]}
                >
                  {session.student}
                </ThemedText>
                <View
                  style={[
                    styles.sessionStatus,
                    {
                      backgroundColor:
                        session.status === "upcoming"
                          ? colors.success + "20"
                          : colors.warning + "20",
                    },
                  ]}
                >
                  <ThemedText
                    style={[
                      styles.sessionStatusText,
                      {
                        color:
                          session.status === "upcoming"
                            ? colors.success
                            : colors.warning,
                      },
                    ]}
                  >
                    {session.status}
                  </ThemedText>
                </View>
              </View>
              <ThemedText
                style={[styles.sessionTime, { color: colors.textSecondary }]}
              >
                {session.time} • {session.type}
              </ThemedText>
              <ThemedText
                style={[styles.sessionNote, { color: colors.textSecondary }]}
              >
                {session.topic}
              </ThemedText>
            </View>
            <TouchableOpacity
              style={[
                styles.joinButton,
                {
                  backgroundColor:
                    session.status === "upcoming"
                      ? colors.primary
                      : colors.border,
                },
              ]}
              disabled={session.status !== "upcoming"}
            >
              <ThemedText
                style={[
                  styles.joinButtonText,
                  {
                    color:
                      session.status === "upcoming"
                        ? "white"
                        : colors.textSecondary,
                  },
                ]}
              >
                {session.status === "upcoming" ? "Join" : "Pending"}
              </ThemedText>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitleQA, { color: colors.text }]}>
          Quick Actions
        </ThemedText>

        <ActionCard
          icon="calendar"
          title="Manage Availability"
          subtitle="Set your open time slots"
          onPress={() => router.push("/(faculty)/appointments")}
        />
        <ActionCard
          icon="people"
          title="View Students"
          subtitle="Check student progress"
          onPress={() => router.push("/(faculty)/students")}
        />
        <ActionCard
          icon="create"
          title="Write Blog"
          subtitle="Share wellness insights"
          onPress={() => router.push("/(faculty)/blogs")}
        />
      </View>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    padding: Spacing.lg,
    borderRadius: Spacing.md,
    marginBottom: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerContent: {
    flex: 1,
  },
  welcome: {
    fontSize: FontSizes["2xl"],
    fontWeight: "700",
    color: "white",
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.base,
    color: "rgba(255,255,255,0.9)",
  },
  statusButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    gap: 4,
  },
  statusText: {
    color: "white",
    fontSize: FontSizes.xs,
    fontWeight: "600",
  },
  statsScroll: {
    marginBottom: Spacing.lg,
  },
  statCard: {
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: Spacing.md,
    marginRight: Spacing.md,
    minWidth: 80,
    boxShadow: "0px 2px 2px rgba(0,0,0,0.1)",
  },
  statNumber: {
    fontSize: FontSizes.lg,
    fontWeight: "700",
    marginVertical: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    fontWeight: "500",
    textAlign: "center",
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: "700",
    marginBottom: 5,
  },
  sectionTitleQA: {
    fontSize: FontSizes.xl,
    fontWeight: "700",
    marginBottom: 15,
  },
  viewAllText: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
  },
  sessionCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: Spacing.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
    boxShadow: "0px 1px 3px rgba(0,0,0,0.1)",
  },
  sessionInfo: {
    flex: 1,
  },
  sessionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  sessionStudent: {
    fontSize: FontSizes.base,
    fontWeight: "700",
  },
  sessionStatus: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: Spacing.xs,
  },
  sessionStatusText: {
    fontSize: FontSizes.xs,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  sessionTime: {
    fontSize: FontSizes.sm,
    fontWeight: "500",
    marginBottom: Spacing.xs,
  },
  sessionNote: {
    fontSize: FontSizes.sm,
  },
  joinButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
    minWidth: 60,
  },
  joinButtonText: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
    textAlign: "center",
  },
});
