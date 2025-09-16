import { StyleSheet, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaWrapper } from '@/components/safe-area-wrapper';
import { Colors, Spacing, FontSizes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const profileStats = [
  { label: 'Sessions', value: '12', icon: 'chatbubbles', color: '#6B9080' },
  { label: 'Streak', value: '7 days', icon: 'flame', color: '#E6B85C' },
  { label: 'Wellness', value: '85%', icon: 'heart', color: '#8FBC8F' },
];

const menuItems = [
  { icon: 'person-outline', title: 'Edit Profile', subtitle: 'Update your information' },
  { icon: 'notifications-outline', title: 'Notifications', subtitle: 'Manage your alerts' },
  { icon: 'shield-outline', title: 'Privacy', subtitle: 'Control your data' },
  { icon: 'help-outline', title: 'Help & Support', subtitle: 'Get assistance' },
  { icon: 'settings-outline', title: 'Settings', subtitle: 'App preferences' },
];

export default function StudentProfile() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => router.replace('/login') }
      ]
    );
  };

  return (
    <SafeAreaWrapper scrollable>
      {/* Profile Header */}
      <View style={[styles.profileHeader, { backgroundColor: colors.primary }]}>
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <ThemedText style={styles.avatarText}>AM</ThemedText>
          </View>
          <TouchableOpacity style={[styles.editButton, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <Ionicons name="camera" size={16} color="white" />
          </TouchableOpacity>
        </View>
        
        <ThemedText style={styles.profileName}>Alex Morgan</ThemedText>
        <ThemedText style={styles.profileEmail}>alex.morgan@university.edu</ThemedText>
        <ThemedText style={styles.profileYear}>3rd Year • Computer Science</ThemedText>
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        {profileStats.map((stat, index) => (
          <View key={index} style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
              <Ionicons name={stat.icon as any} size={20} color={stat.color} />
            </View>
            <ThemedText style={[styles.statValue, { color: colors.text }]}>{stat.value}</ThemedText>
            <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>{stat.label}</ThemedText>
          </View>
        ))}
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
          Recent Activity
        </ThemedText>
        
        <View style={[styles.activityCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.activityIcon, { backgroundColor: colors.success + '20' }]}>
            <Ionicons name="checkmark-circle" size={20} color={colors.success} />
          </View>
          <View style={styles.activityInfo}>
            <ThemedText style={[styles.activityTitle, { color: colors.text }]}>
              Completed Anxiety Assessment
            </ThemedText>
            <ThemedText style={[styles.activityTime, { color: colors.textSecondary }]}>
              2 hours ago
            </ThemedText>
          </View>
        </View>

        <View style={[styles.activityCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.activityIcon, { backgroundColor: colors.primary + '20' }]}>
            <Ionicons name="chatbubbles" size={20} color={colors.primary} />
          </View>
          <View style={styles.activityInfo}>
            <ThemedText style={[styles.activityTitle, { color: colors.text }]}>
              Session with Dr. Sarah Wilson
            </ThemedText>
            <ThemedText style={[styles.activityTime, { color: colors.textSecondary }]}>
              Yesterday
            </ThemedText>
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
          Account
        </ThemedText>
        
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.menuItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <View style={[styles.menuIcon, { backgroundColor: colors.primary + '10' }]}>
              <Ionicons name={item.icon as any} size={20} color={colors.primary} />
            </View>
            <View style={styles.menuContent}>
              <ThemedText style={[styles.menuTitle, { color: colors.text }]}>
                {item.title}
              </ThemedText>
              <ThemedText style={[styles.menuSubtitle, { color: colors.textSecondary }]}>
                {item.subtitle}
              </ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.icon} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout Button */}
      <TouchableOpacity 
        style={[styles.logoutButton, { backgroundColor: colors.error + '10', borderColor: colors.error + '30' }]}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <ThemedText style={[styles.logoutText, { color: colors.error }]}>
          Sign Out
        </ThemedText>
      </TouchableOpacity>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: 'center',
    padding: Spacing.xl,
    borderRadius: Spacing.md,
    marginBottom: Spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: {
    color: 'white',
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  profileEmail: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSizes.sm,
    marginBottom: Spacing.xs,
  },
  profileYear: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: FontSizes.sm,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Spacing.md,
    boxShadow: '0px 1px 2px rgba(0,0,0,0.1)',
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  activityIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: FontSizes.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: FontSizes.sm,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    gap: Spacing.sm,
    marginTop: Spacing.lg,
  },
  logoutText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
  },
});