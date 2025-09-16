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

interface FacultyFormData {
  facultyId: string;
  department: string;
  specialization: string;
  yearsExperience: string;
  qualifications: string;
  languages: string[];
  availableHours: string[];
  sessionTypes: string[];
  counselingApproach: string;
  maxStudentsPerWeek: string;
}

export default function SignupFacultyScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [formData, setFormData] = useState<FacultyFormData>({
    facultyId: "",
    department: "",
    specialization: "",
    yearsExperience: "",
    qualifications: "",
    languages: ["English"],
    availableHours: [],
    sessionTypes: ["video"],
    counselingApproach: "",
    maxStudentsPerWeek: "10",
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return (
          formData.facultyId.length > 0 &&
          formData.department.length > 0 &&
          formData.specialization.length > 0 &&
          formData.yearsExperience.length > 0
        );
      case 2:
        return (
          formData.qualifications.length > 0 && formData.sessionTypes.length > 0
        );
      case 3:
        return formData.counselingApproach.length > 0;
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
    console.log("Faculty registration data:", formData);
    router.push("/(faculty)");
  };

  const updateFormData = (
    field: keyof FacultyFormData,
    value: string | string[]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleArrayValue = (field: keyof FacultyFormData, value: string) => {
    const currentArray = formData[field] as string[];
    const updatedArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value];
    setFormData((prev) => ({ ...prev, [field]: updatedArray }));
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
        Professional Information
      </ThemedText>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Faculty ID *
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
          placeholder="Enter your faculty ID"
          placeholderTextColor={colors.icon}
          value={formData.facultyId}
          onChangeText={(text) => updateFormData("facultyId", text)}
          autoCorrect={false}
          accessibilityLabel="Faculty ID"
          accessibilityHint="Enter your university faculty identification number"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Department *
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
          placeholder="e.g., Psychology, Student Affairs, Counseling"
          placeholderTextColor={colors.icon}
          value={formData.department}
          onChangeText={(text) => updateFormData("department", text)}
          autoCapitalize="words"
          accessibilityLabel="Department"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Specialization *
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
          placeholder="e.g., Clinical Psychology, Career Counseling"
          placeholderTextColor={colors.icon}
          value={formData.specialization}
          onChangeText={(text) => updateFormData("specialization", text)}
          autoCapitalize="words"
          accessibilityLabel="Specialization"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Years of Experience *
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
          placeholder="Number of years in counseling"
          placeholderTextColor={colors.icon}
          value={formData.yearsExperience}
          onChangeText={(text) => updateFormData("yearsExperience", text)}
          keyboardType="number-pad"
          accessibilityLabel="Years of Experience"
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <ThemedText style={[styles.stepTitle, { color: colors.text }]}>
        Qualifications & Services
      </ThemedText>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Qualifications & Certifications *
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
          placeholder="List your degrees, certifications, and relevant qualifications..."
          placeholderTextColor={colors.icon}
          value={formData.qualifications}
          onChangeText={(text) => updateFormData("qualifications", text)}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          autoCapitalize="sentences"
          accessibilityLabel="Qualifications"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Session Types Offered *
        </ThemedText>
        <View style={styles.checkboxGroup}>
          {["video", "voice", "chat", "in-person"].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.checkboxOption,
                {
                  backgroundColor: formData.sessionTypes.includes(type)
                    ? colors.primary
                    : colors.surface,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => toggleArrayValue("sessionTypes", type)}
              accessibilityLabel={`Toggle ${type} sessions`}
              accessibilityRole="checkbox"
              accessibilityState={{
                checked: formData.sessionTypes.includes(type),
              }}
            >
              <Ionicons
                name={
                  formData.sessionTypes.includes(type)
                    ? "checkbox"
                    : "square-outline"
                }
                size={20}
                color={
                  formData.sessionTypes.includes(type)
                    ? "white"
                    : colors.primary
                }
              />
              <ThemedText
                style={[
                  styles.checkboxText,
                  {
                    color: formData.sessionTypes.includes(type)
                      ? "white"
                      : colors.text,
                  },
                ]}
              >
                {type.charAt(0).toUpperCase() + type.slice(1).replace("-", " ")}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Maximum Students per Week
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
          placeholder="10"
          placeholderTextColor={colors.icon}
          value={formData.maxStudentsPerWeek}
          onChangeText={(text) => updateFormData("maxStudentsPerWeek", text)}
          keyboardType="number-pad"
          accessibilityLabel="Maximum Students per Week"
        />
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <ThemedText style={[styles.stepTitle, { color: colors.text }]}>
        Counseling Approach
      </ThemedText>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Your Counseling Philosophy & Approach *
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
          placeholder="Describe your counseling approach, methodologies, and how you help students..."
          placeholderTextColor={colors.icon}
          value={formData.counselingApproach}
          onChangeText={(text) => updateFormData("counselingApproach", text)}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
          autoCapitalize="sentences"
          accessibilityLabel="Counseling Approach"
        />
      </View>

      <View style={styles.inputGroup}>
        <ThemedText style={[styles.label, { color: colors.text }]}>
          Languages Spoken
        </ThemedText>
        <View style={styles.checkboxGroup}>
          {["English", "Spanish", "French", "Mandarin", "Hindi", "Other"].map(
            (lang) => (
              <TouchableOpacity
                key={lang}
                style={[
                  styles.checkboxOption,
                  {
                    backgroundColor: formData.languages.includes(lang)
                      ? colors.primary
                      : colors.surface,
                    borderColor: colors.border,
                  },
                ]}
                onPress={() => toggleArrayValue("languages", lang)}
                accessibilityLabel={`Toggle ${lang} language`}
                accessibilityRole="checkbox"
                accessibilityState={{
                  checked: formData.languages.includes(lang),
                }}
              >
                <Ionicons
                  name={
                    formData.languages.includes(lang)
                      ? "checkbox"
                      : "square-outline"
                  }
                  size={16}
                  color={
                    formData.languages.includes(lang) ? "white" : colors.primary
                  }
                />
                <ThemedText
                  style={[
                    styles.checkboxText,
                    {
                      color: formData.languages.includes(lang)
                        ? "white"
                        : colors.text,
                      fontSize: FontSizes.sm,
                    },
                  ]}
                >
                  {lang}
                </ThemedText>
              </TouchableOpacity>
            )
          )}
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
            name="school-outline"
            size={Screen.isTablet ? 80 : 60}
            color={colors.primary}
          />
          <ThemedText style={[CommonStyles.title, { color: colors.text }]}>
            Faculty Registration
          </ThemedText>
          <ThemedText
            style={[styles.subtitle, { color: colors.textSecondary }]}
          >
            Set up your profile to start mentoring students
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
    marginBottom: Spacing.lg,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSizes.base,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: Spacing.sm,
    padding: Spacing.sm,
    fontSize: FontSizes.base,
    height: Screen.isTablet ? 120 : 100,
    textAlignVertical: "top",
    lineHeight: FontSizes.base * 1.4,
  },
  checkboxGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  checkboxOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    gap: Spacing.xs,
    minHeight: 40,
    marginBottom: Spacing.xs,
  },
  checkboxText: {
    fontSize: FontSizes.sm,
    fontWeight: "500",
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
