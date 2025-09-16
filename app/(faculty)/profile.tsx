import { StyleSheet, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaWrapper } from '@/components/safe-area-wrapper';
import { ActionCard } from '@/components/action-card';
import { Colors, Spacing, FontSizes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const facultyStats = {
  totalSessions: 342,
  activeStudents: 28,
  rating: 4.9,
  responseTime: '< 1 hour',
  completionRate: 94,
  specializations: ['Anxiety', 'Depression', 'Academic Stress'],
  yearsExperience: 15,
  certifications: ['Licensed Psychologist', 'CBT Certified', 'Trauma Informed']
};

const recentAchievements = [
  { id: '1', title: 'Top Rated Counselor', description: 'Highest student satisfaction this month', icon: 'star', color: '#FFD700' },
  { id: '2', title: 'Quick Responder', description: 'Average response time under 30 minutes', icon: 'flash', color: '#6B9080' },
  { id: '3', title: 'Milestone Reached', description: '300+ successful counseling sessions', icon: 'trophy', color: '#E6B85C' },
];

export default function FacultyProfile() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [availabilityStatus, setAvailabilityStatus] = useState<'available' | 'busy' | 'offline'>('available');

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: () => router.replace('/login') }
    ]);
  };

  const toggleAvailability = () => {
    const statuses: ('available' | 'busy' | 'offline')[] = ['available', 'busy', 'offline'];
    const currentIndex = statuses.indexOf(availabilityStatus);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    setAvailabilityStatus(nextStatus);
  };

  const getStatusColor = () => {
    switch (availabilityStatus) {
      case 'available': return colors.success;
      case 'busy': return colors.warning;
      case 'offline': return colors.textSecondary;
    }
  };

  return (
    <SafeAreaWrapper>
      {/* Header Card */}
      <View style={[styles.headerCard, { backgroundColor: colors.primary }]}>
        <View style={styles.profileSection}>
          <View style={[styles.avatarContainer, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <ThemedText style={styles.avatarText}>DS</ThemedText>
            <TouchableOpacity style={[styles.editAvatarButton, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
              <Ionicons name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.profileInfo}>
            <ThemedText style={styles.name}>Dr. Sarah Smith</ThemedText>
            <ThemedText style={styles.department}>Psychology Department</ThemedText>
            <ThemedText style={styles.experience}>{facultyStats.yearsExperience} Years Experience</ThemedText>
          </View>
        </View>
        
        <TouchableOpacity 
          style={[styles.statusButton, { backgroundColor: getStatusColor() }]}
          onPress={toggleAvailability}
        >
          <View style={styles.statusDot} />
          <ThemedText style={styles.statusText}>{availabilityStatus}</ThemedText>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Ionicons name="star" size={24} color={colors.warning} />
            <ThemedText style={[styles.statNumber, { color: colors.text }]}>{facultyStats.rating}</ThemedText>
            <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>Rating</ThemedText>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Ionicons name="people" size={24} color={colors.primary} />
            <ThemedText style={[styles.statNumber, { color: colors.text }]}>{facultyStats.activeStudents}</ThemedText>
            <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>Students</ThemedText>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Ionicons name="chatbubbles" size={24} color={colors.success} />
            <ThemedText style={[styles.statNumber, { color: colors.text }]}>{facultyStats.totalSessions}</ThemedText>
            <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>Sessions</ThemedText>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Ionicons name="time" size={24} color={colors.secondary} />
            <ThemedText style={[styles.statNumber, { color: colors.text }]}>{facultyStats.responseTime}</ThemedText>
            <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>Response</ThemedText>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Recent Achievements</ThemedText>
          {recentAchievements.map((achievement) => (
            <View key={achievement.id} style={[styles.achievementCard, { backgroundColor: colors.surface }]}>
              <View style={[styles.achievementIcon, { backgroundColor: achievement.color + '20' }]}>
                <Ionicons name={achievement.icon as any} size={24} color={achievement.color} />
              </View>
              <View style={styles.achievementInfo}>
                <ThemedText style={[styles.achievementTitle, { color: colors.text }]}>{achievement.title}</ThemedText>
                <ThemedText style={[styles.achievementDesc, { color: colors.textSecondary }]}>{achievement.description}</ThemedText>
              </View>
            </View>
          ))}
        </View>

        {/* Specializations */}
        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Specializations</ThemedText>
          <View style={styles.specializationsContainer}>
            {facultyStats.specializations.map((spec, index) => (
              <View key={index} style={[styles.specializationChip, { backgroundColor: colors.primary + '20' }]}>
                <ThemedText style={[styles.specializationText, { color: colors.primary }]}>{spec}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Settings</ThemedText>
          
          <ActionCard
            icon="person"
            title="Edit Profile"
            subtitle="Update professional information"
          />
          
          <ActionCard
            icon="calendar"
            title="Availability Settings"
            subtitle="Manage your schedule"
            onPress={() => router.push('/(faculty)/appointments')}
          />
          
          <ActionCard
            icon="notifications"
            title="Notifications"
            subtitle="Manage alerts and reminders"
          />
          
          <ActionCard
            icon="analytics"
            title="Performance Analytics"
            subtitle="View detailed session reports"
          />
        </View>

        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: colors.error + '15', borderColor: colors.error }]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
          <ThemedText style={[styles.logoutText, { color: colors.error }]}>Sign Out</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    padding: Spacing.lg,
    borderRadius: Spacing.md,
    marginBottom: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
    position: 'relative',
  },
  avatarText: {
    color: 'white',
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    color: 'white',
    fontSize: FontSizes.xl,
    fontWeight: '700',
    marginBottom: 2,
  },
  department: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: FontSizes.sm,
    marginBottom: 2,
  },
  experience: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSizes.sm,
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    gap: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'white',
  },
  statusText: {
    color: 'white',
    fontSize: FontSizes.xs,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  statCard: {
    width: '48%',
    padding: Spacing.md,
    borderRadius: Spacing.md,
    alignItems: 'center',
    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
    gap: Spacing.xs,
  },
  statNumber: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
    textAlign: 'center',
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    marginBottom: Spacing.sm,
    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    marginBottom: 2,
  },
  achievementDesc: {
    fontSize: FontSizes.sm,
  },
  specializationsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  specializationChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
  },
  specializationText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
  logoutText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
  },
});
