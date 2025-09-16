import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing, FontSizes, CommonStyles } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function OnboardingScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const handleGetStarted = () => {
    router.push('/login');
  };

  return (
    <ThemedView style={CommonStyles.container}>
      <View style={styles.content}>
        <Ionicons name="heart" size={80} color={colors.primary} style={styles.icon} />
        
        <ThemedText style={[styles.title, { color: colors.text }]}>
          MindCare
        </ThemedText>
        
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Your mental wellness companion
        </ThemedText>
        
        <View style={styles.features}>
          {[
            { icon: 'chatbubbles', text: 'Connect with faculty mentors' },
            { icon: 'analytics', text: 'Mental health assessments' },
            { icon: 'document-text', text: 'Share your story safely' }
          ].map((feature, index) => (
            <View key={index} style={styles.feature}>
              <View style={[styles.featureIcon, { backgroundColor: colors.primary + '20' }]}>
                <Ionicons name={feature.icon as any} size={20} color={colors.primary} />
              </View>
              <ThemedText style={[styles.featureText, { color: colors.text }]}>
                {feature.text}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>
      
      <TouchableOpacity 
        style={[CommonStyles.button, { backgroundColor: colors.primary }]}
        onPress={handleGetStarted}
        accessibilityLabel="Get started with MindCare"
        accessibilityRole="button"
      >
        <ThemedText style={CommonStyles.buttonText}>
          Get Started
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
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
    fontSize: FontSizes.lg,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    lineHeight: 24,
  },
  features: {
    width: '100%',
    maxWidth: 300,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  featureText: {
    fontSize: FontSizes.base,
    flex: 1,
    lineHeight: 22,
  },
});
