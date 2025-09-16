import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing, FontSizes, CommonStyles } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RoleSelectionScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const handleFacultySelect = () => {
    router.push('/signup-faculty');
  };

  const handleStudentSelect = () => {
    router.push('/signup-student');
  };

  // Mock login functions for development
  const handleMockFacultyLogin = () => {
    router.push('/(faculty)');
  };

  const handleMockStudentLogin = () => {
    router.push('/(student)');
  };

  return (
    <ThemedView style={CommonStyles.container}>
      <View style={styles.content}>
        <Ionicons name="people" size={60} color={colors.primary} style={styles.icon} />
        
        <ThemedText style={[styles.title, { color: colors.text }]}>
          Choose Your Role
        </ThemedText>
        
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Select how you'll be using MindCare
        </ThemedText>
        
        <View style={styles.options}>
          <TouchableOpacity 
            style={[styles.optionCard, { backgroundColor: colors.primary }]}
            onPress={handleFacultySelect}
            accessibilityLabel="Select Faculty role"
            accessibilityRole="button"
          >
            <Ionicons name="school" size={32} color="white" style={styles.optionIcon} />
            <ThemedText style={styles.optionTitle}>Faculty</ThemedText>
            <ThemedText style={styles.optionDesc}>Provide counseling and support</ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.optionCard, { backgroundColor: colors.secondary }]}
            onPress={handleStudentSelect}
            accessibilityLabel="Select Student role"
            accessibilityRole="button"
          >
            <Ionicons name="person" size={32} color="white" style={styles.optionIcon} />
            <ThemedText style={styles.optionTitle}>Student</ThemedText>
            <ThemedText style={styles.optionDesc}>Seek support and wellness</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Mock Login Buttons for Development */}
        <View style={styles.mockSection}>
          <ThemedText style={[styles.mockTitle, { color: colors.textSecondary }]}>
            Quick Access (Dev Mode)
          </ThemedText>
          <View style={styles.mockButtons}>
            <TouchableOpacity 
              style={[styles.mockButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={handleMockFacultyLogin}
            >
              <ThemedText style={[styles.mockButtonText, { color: colors.primary }]}>
                Faculty Dashboard
              </ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.mockButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={handleMockStudentLogin}
            >
              <ThemedText style={[styles.mockButtonText, { color: colors.primary }]}>
                Student Dashboard
              </ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  icon: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSizes['3xl'],
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: Spacing.sm,
    lineHeight: FontSizes['3xl'] * 1.2,
  },
  subtitle: {
    fontSize: FontSizes.base,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    lineHeight: 24,
    paddingHorizontal: Spacing.sm,
  },
  options: {
    width: '100%',
    maxWidth: 320,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  optionCard: {
    padding: Spacing.lg,
    borderRadius: Spacing.md,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    minHeight: 44,
  },
  optionIcon: {
    marginBottom: Spacing.sm,
  },
  optionTitle: {
    color: 'white',
    fontSize: FontSizes.xl,
    fontWeight: '700',
    marginBottom: Spacing.sm,
    lineHeight: 26,
    textAlign: 'center',
  },
  optionDesc: {
    color: 'white',
    fontSize: FontSizes.sm,
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 20,
    paddingHorizontal: Spacing.sm,
  },
  mockSection: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
  },
  mockTitle: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  mockButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
    width: '100%',
  },
  mockButton: {
    flex: 1,
    padding: Spacing.sm,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    alignItems: 'center',
    minHeight: 44,
    justifyContent: 'center',
  },
  mockButtonText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 18,
  },
});
