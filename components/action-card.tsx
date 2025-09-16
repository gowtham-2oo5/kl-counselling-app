import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing, FontSizes, FontWeights } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ActionCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  variant?: 'primary' | 'surface';
  onPress?: () => void;
}

export function ActionCard({ 
  icon, 
  title, 
  subtitle, 
  variant = 'surface',
  onPress 
}: ActionCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity 
      style={[
        styles.card, 
        isPrimary 
          ? { backgroundColor: colors.primaryDeep }
          : { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }
      ]}
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityLabel={`${title}${subtitle ? `: ${subtitle}` : ''}`}
      accessibilityRole="button"
    >
      <View style={[
        styles.iconContainer,
        { backgroundColor: isPrimary ? 'rgba(255,255,255,0.15)' : colors.primary + '15' }
      ]}>
        <Ionicons 
          name={icon} 
          size={26} 
          color={isPrimary ? 'white' : colors.primary} 
        />
      </View>
      
      <View style={styles.content}>
        <ThemedText style={[
          styles.title, 
          { color: isPrimary ? 'white' : colors.text }
        ]}>
          {title}
        </ThemedText>
        {subtitle && (
          <ThemedText style={[
            styles.subtitle, 
            { color: isPrimary ? 'rgba(255,255,255,0.9)' : colors.textSecondary }
          ]}>
            {subtitle}
          </ThemedText>
        )}
      </View>
      
      <Ionicons 
        name="chevron-forward" 
        size={18} 
        color={isPrimary ? 'rgba(255,255,255,0.7)' : colors.icon} 
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: Spacing.md,
    marginBottom: Spacing.md,
    minHeight: 60,
    boxShadow: '0px 3px 6px rgba(0,0,0,0.12)',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    lineHeight: FontSizes.base * 1.4,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: FontSizes.sm,
    lineHeight: FontSizes.sm * 1.4,
  },
});
