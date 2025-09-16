import {
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState, useRef, useEffect } from "react";
import { ThemedText } from "@/components/themed-text";
import { SafeAreaWrapper } from "@/components/safe-area-wrapper";
import { Colors, Spacing, FontSizes, FontWeights, TherapeuticSpacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const testQuestions = {
  anxiety: [
    {
      id: 1,
      text: "How often do you feel nervous or anxious?",
      options: ["Never", "Sometimes", "Often", "Always"],
    },
    {
      id: 2,
      text: "Do you worry about things that might happen?",
      options: ["Not at all", "A little", "Quite a bit", "Extremely"],
    },
    {
      id: 3,
      text: "How often do you have trouble relaxing?",
      options: ["Never", "Rarely", "Sometimes", "Very often"],
    },
    {
      id: 4,
      text: "Do you feel restless or on edge?",
      options: ["Never", "Occasionally", "Frequently", "Almost always"],
    },
  ],
  depression: [
    {
      id: 1,
      text: "How often do you feel down or hopeless?",
      options: ["Never", "Rarely", "Sometimes", "Often"],
    },
    {
      id: 2,
      text: "Do you have little interest in activities?",
      options: ["Not at all", "A little", "Moderately", "Very much"],
    },
    {
      id: 3,
      text: "How is your energy level lately?",
      options: ["Very high", "Normal", "Low", "Very low"],
    },
    {
      id: 4,
      text: "How well are you sleeping?",
      options: ["Very well", "Well", "Poorly", "Very poorly"],
    },
  ],
  stress: [
    {
      id: 1,
      text: "How overwhelmed do you feel?",
      options: ["Not at all", "Slightly", "Moderately", "Extremely"],
    },
    {
      id: 2,
      text: "How well are you managing your workload?",
      options: ["Very well", "Well", "Struggling", "Not coping"],
    },
    {
      id: 3,
      text: "Do you feel in control of your life?",
      options: ["Completely", "Mostly", "Somewhat", "Not at all"],
    },
    {
      id: 4,
      text: "How often do you feel stressed?",
      options: ["Never", "Rarely", "Often", "Constantly"],
    },
  ],
};

const testInfo = {
  anxiety: {
    title: "Anxiety Assessment",
    color: "#E6B85C",
    icon: "heart-outline",
  },
  depression: {
    title: "Mood Tracker",
    color: "#8FBC8F",
    icon: "sunny-outline",
  },
  stress: { title: "Stress Meter", color: "#6B9080", icon: "pulse-outline" },
};

export default function WellnessTest() {
  const { testId } = useLocalSearchParams<{ testId: string }>();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: ((currentQuestion + 1) / questions.length) * 100,
      duration: 300,
      useNativeDriver: false,
    }).start();

    // Slide in animation for new question
    slideAnim.setValue(50);
    fadeAnim.setValue(0);
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentQuestion]);

  const test = testInfo[testId as keyof typeof testInfo];
  const questions = testQuestions[testId as keyof typeof testQuestions];

  if (!test || !questions) {
    return (
      <SafeAreaWrapper>
        <View style={styles.errorContainer}>
          <ThemedText
            style={[styles.errorText, { color: colors.textSecondary }]}
          >
            Test not found
          </ThemedText>
        </View>
      </SafeAreaWrapper>
    );
  }

  const handleAnswer = (answerIndex: number) => {
    setSelectedOption(answerIndex);

    // Button press animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Delay before moving to next question
    setTimeout(() => {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = answerIndex;
      setAnswers(newAnswers);
      setSelectedOption(null);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResults(true);
      }
    }, 600);
  };

  const getScore = () => {
    const total = answers.reduce((sum, answer) => sum + answer, 0);
    const percentage = Math.round((total / (questions.length * 3)) * 100);
    return percentage;
  };

  const getScoreLevel = (score: number) => {
    if (score < 25)
      return {
        level: "Excellent",
        color: colors.celebration,
        message: "You're doing great! 🌟 Keep up the positive habits.",
        emoji: "😊",
        recommendation: "Continue your current wellness routine",
      };
    if (score < 50)
      return {
        level: "Good",
        color: colors.primary,
        message: "You're managing well with some room for improvement. 💪",
        emoji: "🙂",
        recommendation: "Try some self-care activities",
      };
    if (score < 75)
      return {
        level: "Moderate",
        color: colors.warning,
        message:
          "Consider reaching out for support. You don't have to handle this alone. 🤝",
        emoji: "😐",
        recommendation: "Book a counseling session",
      };
    return {
      level: "Needs Attention",
      color: colors.error,
      message: "Please prioritize your mental health. Help is available. 💚",
      emoji: "😟",
      recommendation: "Speak with a counselor today",
    };
  };

  if (showResults) {
    const score = getScore();
    const result = getScoreLevel(score);

    return (
      <SafeAreaWrapper>
        <View style={styles.header}>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: colors.surface }]}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.resultsContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.resultsHeader}>
            <View
              style={[
                styles.resultIcon,
                { backgroundColor: result.color + "15" },
              ]}
            >
              <ThemedText style={styles.resultEmoji}>{result.emoji}</ThemedText>
            </View>

            <ThemedText style={[styles.resultTitle, { color: colors.text }]}>
              Assessment Complete! 🎉
            </ThemedText>
            <ThemedText
              style={[styles.resultSubtitle, { color: colors.textSecondary }]}
            >
              {test.title} Results
            </ThemedText>
          </View>

          <View
            style={[
              styles.scoreCard,
              {
                backgroundColor: result.color + "10",
                borderColor: result.color,
              },
            ]}
          >
            <View style={styles.scoreHeader}>
              <ThemedText
                style={[styles.scoreLabel, { color: colors.textSecondary }]}
              >
                Your Wellness Score
              </ThemedText>
              <View
                style={[styles.scoreBadge, { backgroundColor: result.color }]}
              >
                <ThemedText style={styles.scoreBadgeText}>
                  {result.level}
                </ThemedText>
              </View>
            </View>

            <View style={styles.scoreDisplay}>
              <ThemedText style={[styles.scoreValue, { color: result.color }]}>
                {score}
              </ThemedText>
              <ThemedText
                style={[styles.scoreOutOf, { color: colors.textSecondary }]}
              >
                / 100
              </ThemedText>
            </View>

            <View style={[styles.scoreBar, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.scoreBarFill,
                  { width: `${score}%`, backgroundColor: result.color },
                ]}
              />
            </View>
          </View>

          <View
            style={[styles.messageCard, { backgroundColor: colors.surface }]}
          >
            <ThemedText style={[styles.messageTitle, { color: colors.text }]}>
              What this means:
            </ThemedText>
            <ThemedText
              style={[styles.messageText, { color: colors.textSecondary }]}
            >
              {result.message}
            </ThemedText>
            <View
              style={[
                styles.recommendationCard,
                { backgroundColor: result.color + "10" },
              ]}
            >
              <Ionicons name="bulb" size={20} color={result.color} />
              <ThemedText
                style={[styles.recommendationText, { color: result.color }]}
              >
                {result.recommendation}
              </ThemedText>
            </View>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/(student)/counseling")}
            >
              <Ionicons name="chatbubbles" size={20} color="white" />
              <ThemedText style={styles.actionButtonText}>
                Book Session
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderWidth: 1,
                },
              ]}
              onPress={() => router.back()}
            >
              <Ionicons name="home" size={20} color={colors.text} />
              <ThemedText
                style={[styles.actionButtonText, { color: colors.text }]}
              >
                Go Home
              </ThemedText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaWrapper>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];

  return (
    <SafeAreaWrapper>
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: colors.surface }]}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <ThemedText style={[styles.testTitle, { color: colors.text }]}>
            {test.title}
          </ThemedText>
          <ThemedText
            style={[styles.questionCounter, { color: colors.textSecondary }]}
          >
            {currentQuestion + 1} of {questions.length}
          </ThemedText>
        </View>
      </View>

      <View
        style={[styles.progressContainer, { backgroundColor: colors.surface }]}
      >
        <View style={styles.progressHeader}>
          <ThemedText
            style={[styles.progressLabel, { color: colors.textSecondary }]}
          >
            Progress
          </ThemedText>
          <ThemedText style={[styles.progressPercent, { color: test.color }]}>
            {Math.round(progress)}%
          </ThemedText>
        </View>
        <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ["0%", "100%"],
                  extrapolate: "clamp",
                }),
                backgroundColor: test.color,
              },
            ]}
          />
        </View>
        <View style={styles.progressDots}>
          {questions.map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                {
                  backgroundColor:
                    index <= currentQuestion ? test.color : colors.border,
                },
              ]}
            />
          ))}
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.questionCard,
            {
              backgroundColor: colors.surface,
              transform: [{ translateY: slideAnim }],
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.questionHeader}>
            <View
              style={[
                styles.questionIcon,
                { backgroundColor: test.color + "15" },
              ]}
            >
              <Ionicons name={test.icon as any} size={24} color={test.color} />
            </View>
            <ThemedText
              style={[styles.questionNumber, { color: colors.textSecondary }]}
            >
              Question {currentQuestion + 1}
            </ThemedText>
          </View>

          <ThemedText style={[styles.questionText, { color: colors.text }]}>
            {question.text}
          </ThemedText>

          <View style={styles.optionsContainer}>
            {question.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const wasAnswered = answers[currentQuestion] === index;

              return (
                <Animated.View
                  key={index}
                  style={{
                    transform: [{ scale: isSelected ? scaleAnim : 1 }],
                  }}
                >
                  <TouchableOpacity
                    style={[
                      styles.optionButton,
                      {
                        backgroundColor: isSelected
                          ? test.color + "25"
                          : wasAnswered
                          ? test.color + "15"
                          : colors.background,
                        borderColor:
                          isSelected || wasAnswered
                            ? test.color
                            : colors.border,
                        borderWidth: isSelected ? 3 : 1,
                      },
                    ]}
                    onPress={() => handleAnswer(index)}
                    disabled={selectedOption !== null}
                  >
                    <View style={styles.optionContent}>
                      <View
                        style={[
                          styles.optionNumber,
                          {
                            backgroundColor:
                              isSelected || wasAnswered
                                ? test.color
                                : colors.border,
                          },
                        ]}
                      >
                        <ThemedText
                          style={[
                            styles.optionNumberText,
                            {
                              color:
                                isSelected || wasAnswered
                                  ? "white"
                                  : colors.textSecondary,
                            },
                          ]}
                        >
                          {String.fromCharCode(65 + index)}
                        </ThemedText>
                      </View>
                      <ThemedText
                        style={[
                          styles.optionText,
                          {
                            color:
                              isSelected || wasAnswered
                                ? test.color
                                : colors.text,
                          },
                        ]}
                      >
                        {option}
                      </ThemedText>
                      {isSelected && (
                        <Ionicons
                          name="checkmark-circle"
                          size={24}
                          color={test.color}
                        />
                      )}
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
  },
  headerInfo: {
    flex: 1,
  },
  testTitle: {
    fontSize: FontSizes.lg,
    fontWeight: "700",
  },
  questionCounter: {
    fontSize: FontSizes.sm,
  },
  progressContainer: {
    padding: Spacing.lg,
    borderRadius: Spacing.md,
    marginBottom: Spacing.lg,
    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  progressLabel: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
  },
  progressPercent: {
    fontSize: FontSizes.sm,
    fontWeight: "700",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: Spacing.md,
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressDots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.xs,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  content: {
    flex: 1,
  },
  questionCard: {
    padding: Spacing.xl,
    borderRadius: Spacing.lg,
    boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
    margin: Spacing.md,
  },
  questionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  questionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  questionNumber: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
  },
  questionText: {
    fontSize: FontSizes["2xl"],
    fontWeight: "700",
    lineHeight: FontSizes["2xl"] * 1.3,
    marginBottom: Spacing.xl,
    textAlign: "center",
  },
  optionsContainer: {
    gap: Spacing.lg,
  },
  optionButton: {
    padding: Spacing.lg,
    borderRadius: Spacing.md,
    boxShadow: "0px 2px 4px rgba(0,0,0,0.05)",
  },
  optionContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  optionNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  optionNumberText: {
    fontSize: FontSizes.sm,
    fontWeight: "700",
  },
  optionText: {
    fontSize: FontSizes.base,
    fontWeight: "500",
    flex: 1,
    lineHeight: 22,
  },
  resultsContainer: {
    flex: 1,
    padding: Spacing.md,
  },
  resultsHeader: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  resultIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  resultEmoji: {
    fontSize: 48,
  },
  resultTitle: {
    fontSize: FontSizes["3xl"],
    fontWeight: "700",
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  resultSubtitle: {
    fontSize: FontSizes.base,
    textAlign: "center",
  },
  scoreCard: {
    padding: Spacing.xl,
    borderRadius: Spacing.lg,
    borderWidth: 2,
    marginBottom: Spacing.lg,
    boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
  },
  scoreHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  scoreLabel: {
    fontSize: FontSizes.base,
    fontWeight: "600",
  },
  scoreBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Spacing.sm,
  },
  scoreBadgeText: {
    color: "white",
    fontSize: FontSizes.xs,
    fontWeight: "700",
  },
  scoreDisplay: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  scoreValue: {
    fontSize: 64,
    fontWeight: "700",
    lineHeight: 64,
  },
  scoreOutOf: {
    fontSize: FontSizes.xl,
    marginLeft: Spacing.xs,
  },
  scoreBar: {
    height: 12,
    borderRadius: 6,
    marginBottom: Spacing.sm,
  },
  scoreBarFill: {
    height: "100%",
    borderRadius: 6,
  },
  messageCard: {
    padding: Spacing.xl,
    borderRadius: Spacing.lg,
    marginBottom: Spacing.lg,
    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
  },
  messageTitle: {
    fontSize: FontSizes.lg,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  messageText: {
    fontSize: FontSizes.base,
    lineHeight: 24,
    marginBottom: Spacing.md,
  },
  recommendationCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    gap: Spacing.sm,
  },
  recommendationText: {
    fontSize: FontSizes.base,
    fontWeight: "600",
    flex: 1,
  },
  actionButtons: {
    gap: Spacing.md,
    width: "100%",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    gap: Spacing.sm,
  },
  actionButtonText: {
    color: "white",
    fontSize: FontSizes.base,
    fontWeight: "600",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: FontSizes.base,
  },
});
