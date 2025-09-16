import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaWrapper } from "@/components/safe-area-wrapper";
import { Colors, Spacing, FontSizes } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const studentsData = [
  {
    id: "1",
    name: "Alex Johnson",
    avatar: "AJ",
    year: "3rd Year",
    major: "Computer Science",
    lastSession: "2 days ago",
    totalSessions: 8,
    status: "active",
    riskLevel: "low",
    concerns: ["Academic Stress", "Time Management"],
    progress: 75,
    nextAppointment: "Tomorrow 2:00 PM",
    email: "alex.j@university.edu",
    phone: "+1 (555) 123-4567",
  },
  {
    id: "2",
    name: "Sarah Kim",
    avatar: "SK",
    year: "2nd Year",
    major: "Psychology",
    lastSession: "1 week ago",
    totalSessions: 12,
    status: "needs_attention",
    riskLevel: "medium",
    concerns: ["Social Anxiety", "Depression"],
    progress: 60,
    nextAppointment: "Friday 11:00 AM",
    email: "sarah.k@university.edu",
    phone: "+1 (555) 234-5678",
  },
  {
    id: "3",
    name: "Mike Rodriguez",
    avatar: "MR",
    year: "4th Year",
    major: "Engineering",
    lastSession: "3 days ago",
    totalSessions: 15,
    status: "improving",
    riskLevel: "low",
    concerns: ["Career Anxiety", "Perfectionism"],
    progress: 85,
    nextAppointment: "Monday 10:30 AM",
    email: "mike.r@university.edu",
    phone: "+1 (555) 345-6789",
  },
  {
    id: "4",
    name: "Emma Wilson",
    avatar: "EW",
    year: "1st Year",
    major: "Biology",
    lastSession: "5 days ago",
    totalSessions: 4,
    status: "new",
    riskLevel: "medium",
    concerns: ["Homesickness", "Academic Adjustment"],
    progress: 40,
    nextAppointment: "Wednesday 3:00 PM",
    email: "emma.w@university.edu",
    phone: "+1 (555) 456-7890",
  },
  {
    id: "5",
    name: "David Chen",
    avatar: "DC",
    year: "3rd Year",
    major: "Business",
    lastSession: "1 day ago",
    totalSessions: 20,
    status: "stable",
    riskLevel: "low",
    concerns: ["Work-Life Balance", "Relationship Issues"],
    progress: 90,
    nextAppointment: "Next week",
    email: "david.c@university.edu",
    phone: "+1 (555) 567-8901",
  },
];

export default function FacultyStudents() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "active" | "needs_attention" | "improving"
  >("all");
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const filteredStudents = studentsData.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.major.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || student.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return colors.success;
      case "needs_attention":
        return colors.error;
      case "improving":
        return colors.primary;
      case "new":
        return colors.warning;
      case "stable":
        return colors.secondary;
      default:
        return colors.textSecondary;
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return colors.success;
      case "medium":
        return colors.warning;
      case "high":
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  return (
    <SafeAreaWrapper>
      <View style={styles.header}>
        <ThemedText style={[styles.title, { color: colors.text }]}>
          My Students
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Manage and track student progress
        </ThemedText>
      </View>

      {/* Search and Filter */}
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Ionicons name="search" size={20} color={colors.icon} />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search students..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
      >
        {["all", "active", "needs_attention", "improving"].map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.filterChip,
              {
                backgroundColor:
                  filterStatus === status ? colors.primary : colors.surface,
                borderColor: colors.border,
              },
            ]}
            onPress={() => setFilterStatus(status as any)}
          >
            <ThemedText
              style={[
                styles.filterText,
                { color: filterStatus === status ? "white" : colors.text },
              ]}
            >
              {status.replace("_", " ")}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Students List */}
      <ScrollView
        style={styles.studentsList}
        showsVerticalScrollIndicator={false}
      >
        {filteredStudents.map((student) => (
          <TouchableOpacity
            key={student.id}
            style={[
              styles.studentCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
            onPress={() =>
              setSelectedStudent(
                selectedStudent === student.id ? null : student.id
              )
            }
          >
            <View style={styles.studentHeader}>
              <View
                style={[styles.avatar, { backgroundColor: colors.primary }]}
              >
                <ThemedText style={styles.avatarText}>
                  {student.avatar}
                </ThemedText>
              </View>

              <View style={styles.studentInfo}>
                <View style={styles.nameRow}>
                  <ThemedText
                    style={[styles.studentName, { color: colors.text }]}
                  >
                    {student.name}
                  </ThemedText>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor: getStatusColor(student.status) + "20",
                      },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.statusText,
                        { color: getStatusColor(student.status) },
                      ]}
                    >
                      {student.status.replace("_", " ")}
                    </ThemedText>
                  </View>
                </View>

                <ThemedText
                  style={[
                    styles.studentDetails,
                    { color: colors.textSecondary },
                  ]}
                >
                  {student.year} • {student.major}
                </ThemedText>

                <View style={styles.progressRow}>
                  <ThemedText
                    style={[
                      styles.progressLabel,
                      { color: colors.textSecondary },
                    ]}
                  >
                    Progress:
                  </ThemedText>
                  <View
                    style={[
                      styles.progressBar,
                      { backgroundColor: colors.border },
                    ]}
                  >
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${student.progress}%`,
                          backgroundColor: colors.primary,
                        },
                      ]}
                    />
                  </View>
                  <ThemedText
                    style={[
                      styles.progressText,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {student.progress}%
                  </ThemedText>
                </View>
              </View>

              <View style={styles.studentActions}>
                <View
                  style={[
                    styles.riskIndicator,
                    { backgroundColor: getRiskColor(student.riskLevel) },
                  ]}
                >
                  <ThemedText style={styles.riskText}>
                    {student.riskLevel[0].toUpperCase()}
                  </ThemedText>
                </View>
                <Ionicons
                  name={
                    selectedStudent === student.id
                      ? "chevron-up"
                      : "chevron-down"
                  }
                  size={20}
                  color={colors.icon}
                />
              </View>
            </View>

            {selectedStudent === student.id && (
              <View
                style={[
                  styles.expandedContent,
                  { borderTopColor: colors.border },
                ]}
              >
                <View style={styles.detailsGrid}>
                  <View style={styles.detailItem}>
                    <ThemedText
                      style={[
                        styles.detailLabel,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Last Session
                    </ThemedText>
                    <ThemedText
                      style={[styles.detailValue, { color: colors.text }]}
                    >
                      {student.lastSession}
                    </ThemedText>
                  </View>

                  <View style={styles.detailItem}>
                    <ThemedText
                      style={[
                        styles.detailLabel,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Total Sessions
                    </ThemedText>
                    <ThemedText
                      style={[styles.detailValue, { color: colors.text }]}
                    >
                      {student.totalSessions}
                    </ThemedText>
                  </View>

                  <View style={styles.detailItem}>
                    <ThemedText
                      style={[
                        styles.detailLabel,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Next Appointment
                    </ThemedText>
                    <ThemedText
                      style={[styles.detailValue, { color: colors.primary }]}
                    >
                      {student.nextAppointment}
                    </ThemedText>
                  </View>
                </View>

                <View style={styles.concernsSection}>
                  <ThemedText
                    style={[
                      styles.concernsLabel,
                      { color: colors.textSecondary },
                    ]}
                  >
                    Primary Concerns:
                  </ThemedText>
                  <View style={styles.concernsContainer}>
                    {student.concerns.map((concern, index) => (
                      <View
                        key={index}
                        style={[
                          styles.concernChip,
                          { backgroundColor: colors.warning + "20" },
                        ]}
                      >
                        <ThemedText
                          style={[
                            styles.concernText,
                            { color: colors.warning },
                          ]}
                        >
                          {concern}
                        </ThemedText>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={[
                      styles.actionButton,
                      { backgroundColor: colors.primary },
                    ]}
                  >
                    <Ionicons name="videocam" size={16} color="white" />
                    <ThemedText style={styles.actionButtonText}>
                      Start Session
                    </ThemedText>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.actionButton,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                        borderWidth: 1,
                      },
                    ]}
                  >
                    <Ionicons name="chatbubble" size={16} color={colors.text} />
                    <ThemedText
                      style={[styles.actionButtonText, { color: colors.text }]}
                    >
                      Message
                    </ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSizes["2xl"],
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.base,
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
  },
  filterScroll: {
    marginBottom: Spacing.sm,
    maxHeight: 36,
  },
  filterChip: {
    paddingHorizontal: Spacing.sm,
    height: 28,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginRight: Spacing.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  filterText: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  studentsList: {
    flexGrow: 1,
  },
  studentCard: {
    borderRadius: Spacing.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
    boxShadow: "0px 1px 3px rgba(0,0,0,0.1)",
  },
  studentHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.sm,
  },
  avatarText: {
    color: "white",
    fontSize: FontSizes.base,
    fontWeight: "700",
  },
  studentInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  studentName: {
    fontSize: FontSizes.base,
    fontWeight: "700",
  },
  statusBadge: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: Spacing.xs,
  },
  statusText: {
    fontSize: FontSizes.xs,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  studentDetails: {
    fontSize: FontSizes.sm,
    marginBottom: Spacing.xs,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  progressLabel: {
    fontSize: FontSizes.xs,
    minWidth: 50,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  progressText: {
    fontSize: FontSizes.xs,
    minWidth: 30,
  },
  studentActions: {
    alignItems: "center",
    gap: Spacing.xs,
  },
  riskIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  riskText: {
    color: "white",
    fontSize: FontSizes.xs,
    fontWeight: "700",
  },
  expandedContent: {
    borderTopWidth: 1,
    padding: Spacing.md,
    paddingTop: Spacing.md,
  },
  detailsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  detailItem: {
    alignItems: "center",
  },
  detailLabel: {
    fontSize: FontSizes.xs,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
  },
  concernsSection: {
    marginBottom: Spacing.md,
  },
  concernsLabel: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  concernsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.xs,
  },
  concernChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Spacing.sm,
  },
  concernText: {
    fontSize: FontSizes.xs,
    fontWeight: "600",
  },
  actionButtons: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
    gap: Spacing.xs,
  },
  actionButtonText: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
    color: "white",
  },
});
