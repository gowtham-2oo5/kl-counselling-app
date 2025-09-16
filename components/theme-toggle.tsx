import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { useColorScheme, toggleColorScheme } from '@/hooks/use-color-scheme';

export function ThemeToggle() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  
  return (
    <TouchableOpacity 
      style={[styles.toggle, { backgroundColor: colors.surface }]}
      onPress={toggleColorScheme}
    >
      <Ionicons 
        name={colorScheme === 'light' ? 'moon' : 'sunny'} 
        size={20} 
        color={colors.icon} 
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  toggle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
