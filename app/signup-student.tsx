import {
  StyleSheet,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import {
  Colors,
  Spacing,
  FontSizes,
  CommonStyles,
  Screen,
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

interface StudentFormData {
  studentId: string;
  yearOfStudy: string;
  major: string;
  preferredLanguage: string;
  emergencyContact: string;
  emergencyPhone: string;
  mentalHealthHistory: string;
  counselingGoals: string;
  communicationPreference: string;
}

export default function SignupStudentScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [formData, setFormData] = useState<StudentFormData>({
    studentId: "",
    yearOfStudy: "",
    major: "",
    preferredLanguage: "English",
    emergencyContact: "",
    emergencyPhone: "",
    mentalHealthHistory: "",
    counselingGoals: "",
    communicationPreference: "video",
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return (
          formData.studentId.length > 0 &&
          formData.yearOfStudy.length > 0 &&
          formData.major.length > 0
        );
      case 2:
        return (
          formData.emergencyContact.length > 0 &&
          formData.emergencyPhone.length > 0
        );
      case 3:
        return formData.counselingGoals.length > 0;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) {
      Alert.alert(
        "Required Fields",
        "Please fill in all required fields before continuing."
      );
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Mock API call - replace with actual implementation
    console.log("Student registration data:", formData);
    router.push("/(student)");
  };

  const updateFormData = (field: keyof StudentFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const renderProgressBar = () => (
    <View style={styles.progressContainer}>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${(currentStep / totalSteps) * 100}%`,
              backgroundColor: colors.primary,
            },
          ]}
        />
      </View>
      <ThemedText
        style={[styles.progressText, { color: colors.textSecondary }]}
      >
        Step {currentStep} of {totalSteps}
      </ThemedText>
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <ThemedText style={[styles.stepTitle, { color: colors.text }]}>
        Academic Information
      </ThemedText>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Student ID *
        </ThemedText>
        <TextInput
          style={[
            CommonStyles.input,
            {
              borderColor: colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
          placeholder="Enter your student ID"
          placeholderTextColor={colors.icon}
          value={formData.studentId}
          onChangeText={(text) => updateFormData("studentId", text)}
          autoCorrect={false}
          accessibilityLabel="Student ID"
          accessibilityHint="Enter your university student identification number"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Year of Study *
        </ThemedText>
        <TextInput
          style={[
            CommonStyles.input,
            {
              borderColor: colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
          placeholder="e.g., 1st Year, 2nd Year, Graduate"
          placeholderTextColor={colors.icon}
          value={formData.yearOfStudy}
          onChangeText={(text) => updateFormData("yearOfStudy", text)}
          autoCapitalize="words"
          accessibilityLabel="Year of Study"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Major/Field of Study *
        </ThemedText>
        <TextInput
          style={[
            CommonStyles.input,
            {
              borderColor: colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
          placeholder="e.g., Computer Science, Psychology"
          placeholderTextColor={colors.icon}
          value={formData.major}
          onChangeText={(text) => updateFormData("major", text)}
          autoCapitalize="words"
          accessibilityLabel="Major or Field of Study"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Preferred Language
        </ThemedText>
        <TextInput
          style={[
            CommonStyles.input,
            {
              borderColor: colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
          placeholder="English"
          placeholderTextColor={colors.icon}
          value={formData.preferredLanguage}
          onChangeText={(text) => updateFormData("preferredLanguage", text)}
          autoCapitalize="words"
          accessibilityLabel="Preferred Language"
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <ThemedText style={[styles.stepTitle, { color: colors.text }]}>
        Emergency Contact
      </ThemedText>
      <ThemedText
        style={[styles.stepDescription, { color: colors.textSecondary }]}
      >
        This information is confidential and only used for emergency situations.
      </ThemedText>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Emergency Contact Name *
        </ThemedText>
        <TextInput
          style={[
            CommonStyles.input,
            {
              borderColor: colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
          placeholder="Full name of emergency contact"
          placeholderTextColor={colors.icon}
          value={formData.emergencyContact}
          onChangeText={(text) => updateFormData("emergencyContact", text)}
          autoCapitalize="words"
          accessibilityLabel="Emergency Contact Name"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Emergency Contact Phone *
        </ThemedText>
        <TextInput
          style={[
            CommonStyles.input,
            {
              borderColor: colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
          placeholder="Phone number with country code"
          placeholderTextColor={colors.icon}
          value={formData.emergencyPhone}
          onChangeText={(text) => updateFormData("emergencyPhone", text)}
          keyboardType="phone-pad"
          accessibilityLabel="Emergency Contact Phone"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Previous Mental Health Support
        </ThemedText>
        <ThemedText style={[styles.fieldDescription, { color: colors.icon }]}>
          Optional - helps us provide better support
        </ThemedText>
        <TextInput
          style={[
            styles.textArea,
            {
              borderColor: colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
          placeholder="Any previous counseling or therapy experience..."
          placeholderTextColor={colors.icon}
          value={formData.mentalHealthHistory}
          onChangeText={(text) => updateFormData("mentalHealthHistory", text)}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          autoCapitalize="sentences"
          accessibilityLabel="Mental Health History"
        />
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <ThemedText style={[styles.stepTitle, { color: colors.text }]}>
        Counseling Preferences
      </ThemedText>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          What do you hope to achieve? *
        </ThemedText>
        <TextInput
          style={[
            styles.textArea,
            {
              borderColor: colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
          placeholder="e.g., Managing stress, improving relationships, academic support..."
          placeholderTextColor={colors.icon}
          value={formData.counselingGoals}
          onChangeText={(text) => updateFormData("counselingGoals", text)}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          autoCapitalize="sentences"
          accessibilityLabel="Counseling Goals"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Preferred Communication Method
        </ThemedText>
        <View style={styles.preferenceOptions}>
          {["video", "voice", "chat"].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.preferenceOption,
                {
                  backgroundColor:
                    formData.communicationPreference === option
                      ? colors.primary
                      : colors.surface,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => updateFormData("communicationPreference", option)}
              accessibilityLabel={`Select ${option} communication`}
              accessibilityRole="radio"
              accessibilityState={{
                selected: formData.communicationPreference === option,
              }}
            >
              <Ionicons
                name={
                  option === "video"
                    ? "videocam"
                    : option === "voice"
                    ? "call"
                    : "chatbubbles"
                }
                size={20}
                color={
                  formData.communicationPreference === option
                    ? "white"
                    : colors.primary
                }
              />
              <ThemedText
                style={[
                  styles.preferenceText,
                  {
                    color:
                      formData.communicationPreference === option
                        ? "white"
                        : colors.text,
                  },
                ]}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <ThemedView style={CommonStyles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Ionicons
            name="person-circle"
            size={Screen.isTablet ? 80 : 60}
            color={colors.primary}
          />
          <ThemedText style={[CommonStyles.title, { color: colors.text }]}>
            Student Registration
          </ThemedText>
          <ThemedText
            style={[styles.subtitle, { color: colors.textSecondary }]}
          >
            Complete your profile to connect with counselors
          </ThemedText>
        </View>

        {renderProgressBar()}

        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}

        <View style={styles.navigationButtons}>
          {currentStep > 1 && (
            <TouchableOpacity
              style={[styles.secondaryButton, { borderColor: colors.border }]}
              onPress={handlePrevious}
              accessibilityLabel="Go to previous step"
              accessibilityRole="button"
            >
              <Ionicons name="chevron-back" size={20} color={colors.primary} />
              <ThemedText
                style={[styles.secondaryButtonText, { color: colors.primary }]}
              >
                Previous
              </ThemedText>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              styles.primaryButton,
              {
                backgroundColor: colors.primary,
                flex: currentStep === 1 ? 1 : 0,
                minWidth: currentStep === 1 ? "100%" : "auto",
              },
            ]}
            onPress={handleNext}
            accessibilityLabel={
              currentStep === totalSteps
                ? "Complete registration"
                : "Go to next step"
            }
            accessibilityRole="button"
          >
            <ThemedText style={[CommonStyles.buttonText]}>
              {currentStep === totalSteps ? "Complete Setup" : "Next"}
            </ThemedText>
            {currentStep < totalSteps && (
              <Ionicons
                name="chevron-forward"
                size={20}
                color="white"
                style={styles.buttonIcon}
              />
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  subtitle: {
    fontSize: Screen.isTablet ? FontSizes.lg : FontSizes.base,
    textAlign: "center",
    marginTop: Spacing.sm,
    lineHeight: 1.5,
    maxWidth: Screen.isTablet ? 400 : "100%",
  },
  progressContainer: {
    marginBottom: Spacing.xl,
  },
  progressBar: {
    height: 4,
    backgroundColor: "#E2E8F0",
    borderRadius: 2,
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  progressText: {
    fontSize: FontSizes.sm,
    textAlign: "center",
    fontWeight: "500",
  },
  stepContainer: {
    marginBottom: Spacing.xl,
  },
  stepTitle: {
    fontSize: FontSizes.xl,
    fontWeight: "700",
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  stepDescription: {
    fontSize: FontSizes.sm,
    textAlign: "center",
    marginBottom: Spacing.lg,
    lineHeight: 1.4,
    fontStyle: "italic",
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSizes.base,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  fieldDescription: {
    fontSize: FontSizes.xs,
    marginBottom: Spacing.xs,
    fontStyle: "italic",
  },
  textArea: {
    borderWidth: 1,
    borderRadius: Spacing.sm,
    padding: Spacing.sm,
    fontSize: FontSizes.base,
    height: Screen.isTablet ? 100 : 80,
    textAlignVertical: "top",
    lineHeight: FontSizes.base * 1.4,
  },
  preferenceOptions: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  preferenceOption: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    gap: Spacing.xs,
    minHeight: 44,
  },
  preferenceText: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
  },
  navigationButtons: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  primaryButton: {
    ...CommonStyles.button,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
  },
  secondaryButton: {
    ...CommonStyles.button,
    backgroundColor: "transparent",
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
  },
  secondaryButtonText: {
    fontSize: FontSizes.base,
    fontWeight: "600",
    marginLeft: Spacing.xs,
  },
  buttonIcon: {
    marginLeft: Spacing.xs,
  },
});
