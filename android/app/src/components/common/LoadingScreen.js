import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get("window");

const LoadingScreen = ({
  message = "Loading...",
  showLogo = true,
  backgroundColor = "#f8f9fa",
  fullScreen = true,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const dotsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Initial fade in animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Logo rotation animation
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    );

    // Dots animation
    const dotsAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(dotsAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(dotsAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );

    rotateAnimation.start();
    dotsAnimation.start();

    return () => {
      rotateAnimation.stop();
      dotsAnimation.stop();
    };
  }, [fadeAnim, scaleAnim, rotateAnim, dotsAnim]);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const dotsOpacity = dotsAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.3, 1, 0.3],
  });

  const containerStyle = fullScreen
    ? styles.fullScreenContainer
    : styles.inlineContainer;

  return (
    <View style={[containerStyle, { backgroundColor }]}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {showLogo && (
          <View style={styles.logoContainer}>
            <Animated.View
              style={[
                styles.logoBackground,
                {
                  transform: [{ rotate: rotateInterpolate }],
                },
              ]}
            >
              <Ionicons name="cube" size={48} color="#007AFF" />
            </Animated.View>
            <Text style={styles.appName}>OrderHub</Text>
          </View>
        )}

        <View style={styles.loadingContainer}>
          <ActivityIndicator
            size="large"
            color="#007AFF"
            style={styles.spinner}
          />

          <View style={styles.messageContainer}>
            <Text style={styles.message}>{message}</Text>
            <Animated.View style={[styles.dots, { opacity: dotsOpacity }]}>
              <Text style={styles.dotsText}>...</Text>
            </Animated.View>
          </View>
        </View>

        {showLogo && (
          <View style={styles.taglineContainer}>
            <Text style={styles.tagline}>Manage your orders efficiently</Text>
          </View>
        )}
      </Animated.View>
    </View>
  );
};

// Alternative compact loading component for inline use
export const InlineLoader = ({
  message = "Loading...",
  size = "small",
  color = "#007AFF",
}) => {
  return (
    <View style={styles.inlineLoader}>
      <ActivityIndicator size={size} color={color} />
      {message && (
        <Text style={[styles.inlineMessage, { color }]}>{message}</Text>
      )}
    </View>
  );
};

// Skeleton loading component for list items
export const SkeletonLoader = ({ lines = 3, width = "100%" }) => {
  const skeletonAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const skeletonAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(skeletonAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(skeletonAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    skeletonAnimation.start();

    return () => skeletonAnimation.stop();
  }, [skeletonAnim]);

  const opacity = skeletonAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={[styles.skeletonContainer, { width }]}>
      {Array.from({ length: lines }).map((_, index) => (
        <Animated.View
          key={index}
          style={[
            styles.skeletonLine,
            {
              opacity,
              width: index === lines - 1 ? "60%" : "100%",
            },
          ]}
        />
      ))}
    </View>
  );
};

// Progress loading component
export const ProgressLoader = ({
  progress = 0,
  message = "Loading...",
  showPercentage = true,
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [progress, progressAnim]);

  return (
    <View style={styles.progressContainer}>
      <Text style={styles.progressMessage}>{message}</Text>
      <View style={styles.progressBarContainer}>
        <Animated.View
          style={[
            styles.progressBar,
            {
              width: progressAnim.interpolate({
                inputRange: [0, 100],
                outputRange: ["0%", "100%"],
                extrapolate: "clamp",
              }),
            },
          ]}
        />
      </View>
      {showPercentage && (
        <Text style={styles.progressPercentage}>{Math.round(progress)}%</Text>
      )}
    </View>
  );
};

// Pulsing dot loader component
export const PulseLoader = ({ color = "#007AFF", size = "medium" }) => {
  const pulseAnim1 = useRef(new Animated.Value(0)).current;
  const pulseAnim2 = useRef(new Animated.Value(0)).current;
  const pulseAnim3 = useRef(new Animated.Value(0)).current;

  const dotSize = size === "small" ? 8 : size === "large" ? 16 : 12;

  useEffect(() => {
    const createPulse = (animValue, delay) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animValue, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      );

    const pulse1 = createPulse(pulseAnim1, 0);
    const pulse2 = createPulse(pulseAnim2, 200);
    const pulse3 = createPulse(pulseAnim3, 400);

    pulse1.start();
    pulse2.start();
    pulse3.start();

    return () => {
      pulse1.stop();
      pulse2.stop();
      pulse3.stop();
    };
  }, [pulseAnim1, pulseAnim2, pulseAnim3]);

  const createDotStyle = (animValue) => ({
    width: dotSize,
    height: dotSize,
    borderRadius: dotSize / 2,
    backgroundColor: color,
    marginHorizontal: 2,
    opacity: animValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0.3, 1],
    }),
    transform: [
      {
        scale: animValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0.8, 1.2],
        }),
      },
    ],
  });

  return (
    <View style={styles.pulseContainer}>
      <Animated.View style={createDotStyle(pulseAnim1)} />
      <Animated.View style={createDotStyle(pulseAnim2)} />
      <Animated.View style={createDotStyle(pulseAnim3)} />
    </View>
  );
};

// Spinner with text that changes
export const DynamicLoader = ({
  messages = ["Loading..."],
  interval = 2000,
}) => {
  const [currentMessageIndex, setCurrentMessageIndex] = React.useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (messages.length <= 1) return;

    const messageInterval = setInterval(() => {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, interval);

    return () => clearInterval(messageInterval);
  }, [messages, interval, fadeAnim]);

  return (
    <View style={styles.dynamicLoaderContainer}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Animated.Text style={[styles.dynamicMessage, { opacity: fadeAnim }]}>
        {messages[currentMessageIndex]}
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  inlineContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoBackground: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#007AFF20",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#007AFF",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    letterSpacing: 1,
  },
  loadingContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  spinner: {
    marginBottom: 16,
    transform: [{ scale: 1.2 }],
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  message: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    fontWeight: "500",
  },
  dots: {
    marginLeft: 4,
  },
  dotsText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "bold",
    width: 20,
  },
  taglineContainer: {
    marginTop: 20,
  },
  tagline: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    fontStyle: "italic",
    letterSpacing: 0.5,
  },
  inlineLoader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
  },
  inlineMessage: {
    marginLeft: 12,
    fontSize: 14,
    fontWeight: "500",
  },
  skeletonContainer: {
    paddingVertical: 8,
  },
  skeletonLine: {
    height: 12,
    backgroundColor: "#e1e5e9",
    borderRadius: 6,
    marginBottom: 8,
  },
  progressContainer: {
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 40,
    minWidth: 200,
  },
  progressMessage: {
    fontSize: 16,
    color: "#333",
    marginBottom: 16,
    textAlign: "center",
    fontWeight: "500",
  },
  progressBarContainer: {
    width: "100%",
    height: 8,
    backgroundColor: "#e1e5e9",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 12,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#007AFF",
    borderRadius: 4,
  },
  progressPercentage: {
    fontSize: 14,
    color: "#007AFF",
    fontWeight: "600",
  },
  pulseContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  dynamicLoaderContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  dynamicMessage: {
    fontSize: 16,
    color: "#666",
    marginTop: 16,
    textAlign: "center",
    fontWeight: "500",
    minHeight: 20,
  },
});

export default LoadingScreen;
