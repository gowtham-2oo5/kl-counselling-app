import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaWrapper } from '@/components/safe-area-wrapper';
import { ActionCard } from '@/components/action-card';
import { Colors, Spacing, FontSizes, CommonStyles } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const wellnessTests = [
  {
    id: 'anxiety',
    title: 'Anxiety Check',
    description: 'Quick self-assessment',
    icon: 'heart-outline',
    duration: '2 min',
    color: '#E6B85C',
    lastTaken: 'Yesterday',
    progress: 75
  },
  {
    id: 'depression', 
    title: 'Mood Tracker',
    description: 'Daily wellness check',
    icon: 'sunny-outline',
    duration: '3 min',
    color: '#8FBC8F',
    lastTaken: null,
    progress: 0
  },
  {
    id: 'stress',
    title: 'Stress Meter', 
    description: 'Measure current stress',
    icon: 'pulse-outline',
    duration: '2 min',
    color: '#6B9080',
    lastTaken: '3 days ago',
    progress: 40
  }
];

const moodOptions = [
  { icon: 'happy', color: '#8FBC8F', label: 'Great' },
  { icon: 'remove', color: '#6B9080', label: 'Okay' },
  { icon: 'sad', color: '#A4C3B2', label: 'Low' },
  { icon: 'warning', color: '#E6B85C', label: 'Anxious' },
  { icon: 'moon', color: '#718096', label: 'Tired' }
];

export default function StudentWellness() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const handleTakeTest = (testId: string) => {
    router.push(`/wellness-test?testId=${testId}`);
  };

  const handleMoodSelect = (index: number) => {
    setSelectedMood(index);
    console.log(`Mood selected: ${moodOptions[index].label}`);
  };

  return (
    <SafeAreaWrapper scrollable>
      <View style={styles.header}>
        <ThemedText style={[styles.title, { color: colors.text }]}>
          Wellness Center
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Track your mental health and well-being
        </ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
          How are you feeling?
        </ThemedText>
        <View style={styles.moodContainer}>
          {moodOptions.map((mood, index) => (
            <TouchableOpacity 
              key={index}
              style={[
                styles.moodButton, 
                { 
                  backgroundColor: selectedMood === index ? mood.color : colors.surface,
                  borderColor: selectedMood === index ? mood.color : colors.border 
                }
              ]}
              onPress={() => handleMoodSelect(index)}
              accessibilityLabel={`Feeling ${mood.label}`}
              accessibilityRole="button"
            >
              <Ionicons 
                name={mood.icon as any} 
                size={24} 
                color={selectedMood === index ? 'white' : mood.color} 
              />
              <ThemedText style={[
                styles.moodLabel, 
                { color: selectedMood === index ? 'white' : colors.textSecondary }
              ]}>
                {mood.label}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
          Wellness Assessments
        </ThemedText>
        
        {wellnessTests.map((test) => (
          <TouchableOpacity
            key={test.id}
            style={[styles.testCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => handleTakeTest(test.id)}
          >
            <View style={[styles.testIcon, { backgroundColor: test.color + '20' }]}>
              <Ionicons name={test.icon as any} size={24} color={test.color} />
            </View>
            <View style={styles.testInfo}>
              <View style={styles.testHeader}>
                <ThemedText style={[styles.testTitle, { color: colors.text }]}>
                  {test.title}
                </ThemedText>
                <ThemedText style={[styles.testDuration, { color: test.color }]}>
                  {test.duration}
                </ThemedText>
              </View>
              <ThemedText style={[styles.testDescription, { color: colors.textSecondary }]}>
                {test.description}
              </ThemedText>
              {test.lastTaken && (
                <ThemedText style={[styles.lastTaken, { color: colors.textSecondary }]}>
                  Last taken: {test.lastTaken}
                </ThemedText>
              )}
              {test.progress > 0 && (
                <View style={styles.progressContainer}>
                  <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
                    <View style={[styles.progressFill, { width: `${test.progress}%`, backgroundColor: test.color }]} />
                  </View>
                  <ThemedText style={[styles.progressText, { color: colors.textSecondary }]}>
                    {test.progress}% complete
                  </ThemedText>
                </View>
              )}
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.icon} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
          Self-Care Resources
        </ThemedText>
        
        <View style={styles.resourceGrid}>
          <TouchableOpacity style={[styles.resourceCard, { backgroundColor: colors.primary + '10' }]}>
            <Ionicons name="book" size={24} color={colors.primary} />
            <ThemedText style={[styles.resourceTitle, { color: colors.text }]}>Articles</ThemedText>
            <ThemedText style={[styles.resourceCount, { color: colors.textSecondary }]}>12 new</ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.resourceCard, { backgroundColor: colors.success + '10' }]}>
            <Ionicons name="headset" size={24} color={colors.success} />
            <ThemedText style={[styles.resourceTitle, { color: colors.text }]}>Meditation</ThemedText>
            <ThemedText style={[styles.resourceCount, { color: colors.textSecondary }]}>5 min</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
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
    lineHeight: 24,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    marginBottom: Spacing.md,
    lineHeight: FontSizes.xl * 1.2,
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm,
  },
  moodButton: {
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: Spacing.sm,
    borderWidth: 2,
    minWidth: 60,
    minHeight: 60,
    justifyContent: 'center',
  },
  moodLabel: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  testCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.md,
    borderRadius: Spacing.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
    boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
  },
  testIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  testInfo: {
    flex: 1,
  },
  testHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  testTitle: {
    fontSize: FontSizes.base,
    fontWeight: '700',
  },
  testDescription: {
    fontSize: FontSizes.sm,
    marginBottom: Spacing.xs,
  },
  testDuration: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  lastTaken: {
    fontSize: FontSizes.xs,
    marginBottom: Spacing.xs,
  },
  progressContainer: {
    marginTop: Spacing.xs,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontSize: FontSizes.xs,
  },
  resourceGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  resourceCard: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  resourceTitle: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  resourceCount: {
    fontSize: FontSizes.xs,
  },
});
