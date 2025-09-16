import { StyleSheet, Text, type TextProps } from 'react-native';
import { FontSizes } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: FontSizes.base,
    lineHeight: FontSizes.base * 1.5,
  },
  defaultSemiBold: {
    fontSize: FontSizes.base,
    lineHeight: FontSizes.base * 1.5,
    fontWeight: '600',
  },
  title: {
    fontSize: FontSizes['4xl'],
    fontWeight: 'bold',
    lineHeight: FontSizes['4xl'] * 1.2,
  },
  subtitle: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    lineHeight: FontSizes.xl * 1.4,
  },
  link: {
    fontSize: FontSizes.base,
    lineHeight: FontSizes.base * 1.5,
    color: '#6B9080',
  },
});
