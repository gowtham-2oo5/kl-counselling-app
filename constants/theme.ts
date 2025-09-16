/**
 * Simple, clean theme for psychological counselling app
 */

import { Platform, StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

// Calming, therapeutic colors
const primaryColor = "#6B9080"; // Sage green - calming, therapeutic
const primaryDeep = "#5A7C6A"; // Deeper sage for important CTAs
const secondaryColor = "#A4C3B2"; // Soft mint - gentle accent
const warmAccent = "#E8B4A0"; // Warm peach for achievements/celebration

export const Colors = {
  light: {
    primary: primaryColor,
    primaryDeep: primaryDeep,
    secondary: secondaryColor,
    warmAccent: warmAccent,
    error: "#C97064", // Softer, more therapeutic red
    success: "#8FBC8F",
    warning: "#E6B85C",
    celebration: warmAccent, // For achievements and positive moments

    text: "#2D3748",
    textSecondary: "#4A5568",
    background: "#FFFFFF",
    surface: "#F7FAFC",
    border: "#E2E8F0",
    icon: "#718096",

    // Legacy support
    tint: primaryColor,
    tabIconDefault: "#A0AEC0",
    tabIconSelected: primaryColor,
    accent: secondaryColor,
    card: "#F7FAFC",
  },
  dark: {
    primary: "#8FBC8F",
    primaryDeep: "#7AA87A",
    secondary: "#B8D4C2",
    warmAccent: "#E8B4A0",
    error: "#D4857A", // Softer error for dark mode
    success: "#A4D4A4",
    warning: "#F0C674",
    celebration: "#E8B4A0",

    text: "#F7FAFC",
    textSecondary: "#E2E8F0",
    background: "#1A202C",
    surface: "#2D3748",
    border: "#4A5568",
    icon: "#A0AEC0",

    // Legacy support
    tint: "#8FBC8F",
    tabIconDefault: "#718096",
    tabIconSelected: "#8FBC8F",
    accent: "#B8D4C2",
    card: "#2D3748",
  },
};

// Screen utilities
export const Screen = {
  isTablet: width >= 768,
};

// Enhanced typography with better weights
export const FontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 32,
};

export const FontWeights = {
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

// Enhanced spacing with micro-spacing for fine-tuned layouts
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40, // For major section breaks
};

// Therapeutic spacing - based on psychological comfort zones
export const TherapeuticSpacing = {
  breathingRoom: 20, // Comfortable white space
  focusArea: 12, // Around important content
  gentleGap: 6, // Between related elements
};

// Simple common styles
export const CommonStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
  },

  title: {
    fontSize: FontSizes["3xl"],
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: Spacing.sm,
    lineHeight: FontSizes["3xl"] * 1.2,
  },

  subtitle: {
    fontSize: FontSizes.xl,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },

  button: {
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    alignItems: "center",
    minHeight: 44,
  },

  buttonText: {
    color: "white",
    fontSize: FontSizes.base,
    fontWeight: "600",
  },

  input: {
    borderWidth: 1,
    borderRadius: Spacing.sm,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
    fontSize: FontSizes.base,
    minHeight: 44,
  },
});
