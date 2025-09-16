import { StyleSheet, ScrollView, ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedView } from '@/components/themed-view';

interface SafeAreaWrapperProps extends ViewProps {
  children: React.ReactNode;
  scrollable?: boolean;
}

export function SafeAreaWrapper({ 
  children, 
  scrollable = false, 
  style, 
  ...props 
}: SafeAreaWrapperProps) {
  const insets = useSafeAreaInsets();

  const containerStyle = [
    styles.container,
    {
      paddingTop: insets.top + 20,
      paddingBottom: insets.bottom + 20,
      paddingLeft: insets.left + 20,
      paddingRight: insets.right + 20,
    },
    style,
  ];

  if (scrollable) {
    return (
      <ThemedView style={styles.wrapper}>
        <ScrollView 
          style={containerStyle}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          {...props}
        >
          {children}
        </ScrollView>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.wrapper, containerStyle]} {...props}>
      {children}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
});
