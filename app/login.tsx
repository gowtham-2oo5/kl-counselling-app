import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing, FontSizes, CommonStyles } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const handleMicrosoftLogin = () => {
    router.push('/role-selection');
  };

  return (
    <ThemedView style={CommonStyles.container}>
      <View style={styles.content}>
        <Ionicons name="heart" size={60} color={colors.primary} style={styles.icon} />
        
        <ThemedText style={[styles.title, { color: colors.text }]}>
          Welcome Back
        </ThemedText>
        
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Sign in to continue your wellness journey
        </ThemedText>
        
        <TouchableOpacity 
          style={[CommonStyles.button, styles.microsoftButton, { backgroundColor: colors.primary }]}
          onPress={handleMicrosoftLogin}
          accessibilityLabel="Continue with Microsoft account"
          accessibilityRole="button"
        >
          <Ionicons name="business" size={20} color="white" style={styles.microsoftIcon} />
          <ThemedText style={CommonStyles.buttonText}>
            Continue with Microsoft
          </ThemedText>
        </TouchableOpacity>
        
        <ThemedText style={[styles.helpText, { color: colors.textSecondary }]}>
          Use your university Microsoft account to sign in
        </ThemedText>
      </View>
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
    fontSize: FontSizes.base,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    lineHeight: 24,
    maxWidth: 320,
  },
  microsoftButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 300,
    marginBottom: Spacing.md,
  },
  microsoftIcon: {
    marginRight: Spacing.sm,
  },
  helpText: {
    fontSize: FontSizes.sm,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 280,
  },
});
