import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StatusBar, 
  Dimensions, 
  StyleSheet, 
  ScrollView 
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withRepeat, 
  withTiming,
  Easing,
  withSequence,
  withDelay
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const Step4 = ({ onNavigateBack, onNextStep }) => {
  // State management
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [awaitingConfirmation, setAwaitingConfirmation] = React.useState(false);

  // Animation values
  const pulse = useSharedValue(0);
  const buttonScale = useSharedValue(1);
  const headerAnimation = useSharedValue(0);
  const cardAnimation = useSharedValue(0);
  const floatingAnimation = useSharedValue(0);
  const statusGlow = useSharedValue(0);
  const checkmarkScale = useSharedValue(0);

  // Get timer color based on elapsed time
  const getTimerColor = (seconds) => {
    if (seconds <= 60) {
      return '#22c55e'; // Green for first minute
    } else if (seconds <= 120) {
      return '#f59e0b'; // Orange for second minute
    } else if (seconds <= 180) {
      return '#ef4444'; // Red for third minute
    } else {
      return '#dc2626'; // Dark red after 3 minutes
    }
  };

  // Animated styles
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.3 }],
    opacity: 0.4 + pulse.value * 0.6
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }]
  }));

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerAnimation.value,
    transform: [{ translateY: (1 - headerAnimation.value) * -50 }]
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardAnimation.value,
    transform: [{ translateY: (1 - cardAnimation.value) * 30 }]
  }));

  const floatingStyle = useAnimatedStyle(() => ({
    transform: [{ 
      rotate: `${floatingAnimation.value * 360}deg` 
    }],
    opacity: 0.6
  }));

  const statusGlowStyle = useAnimatedStyle(() => ({
    opacity: statusGlow.value * 0.5,
    transform: [{ scale: 1 + statusGlow.value * 0.1 }]
  }));

  const checkmarkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkmarkScale.value }],
    opacity: checkmarkScale.value
  }));

  // Timer and animations
  useEffect(() => {
    let timer;
    if (isActive && !stepCompleted) {
      timer = setInterval(() => setActiveTime(prev => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, stepCompleted]);

  useEffect(() => {
    headerAnimation.value = withDelay(200, withSpring(1));
    cardAnimation.value = withDelay(400, withSpring(1));
    floatingAnimation.value = withRepeat(
      withTiming(1, { duration: 8000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  useEffect(() => {
    if (isActive && !stepCompleted) {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1000, easing: Easing.bezier(0.4, 0, 0.6, 1) }),
          withTiming(0, { duration: 1000, easing: Easing.bezier(0.4, 0, 0.6, 1) })
        ),
        -1,
        false
      );
      statusGlow.value = stepCompleted ? 1 : 0;
    }
  }, [isActive, stepCompleted]);

  useEffect(() => {
    if (stepCompleted) {
      checkmarkScale.value = withSequence(
        withSpring(1.2, { damping: 8 }),
        withSpring(1, { damping: 10 })
      );
    }
  }, [stepCompleted]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  // Auto-start step when component mounts
  useEffect(() => {
    setTimeout(() => {
      handleStartStep();
    }, 500);
  }, []);

  // Speech functions
  const speakInstructions = () => {
    if (!speechEnabled) return;
    
    const instruction = "Step 4: Open airway. Place baby in sniffing position with slight head tilt. Ensure the airway is properly positioned. Have you opened the airway?";
    setIsSpeaking(true);
    setAwaitingConfirmation(true);
    
    Speech.speak(instruction, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
      onDone: () => {
        setIsSpeaking(false);
      },
      onStopped: () => {
        setIsSpeaking(false);
      }
    });
  };

  const stopSpeech = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const handleConfirmYes = () => {
    stopSpeech();
    setAwaitingConfirmation(false);
    handleCompleteStep();
  };

  const handleConfirmNo = () => {
    stopSpeech();
    setAwaitingConfirmation(false);
    setTimeout(() => {
      speakInstructions();
    }, 1000);
  };

  // Handlers
  const handleStartStep = () => {
    buttonScale.value = withSequence(withSpring(0.95), withSpring(1));
    setIsActive(true);
    setActiveTime(0);
    setTimeout(() => {
      speakInstructions();
    }, 1000);
  };

  const handleCompleteStep = () => {
    buttonScale.value = withSequence(withSpring(0.95), withSpring(1));
    setStepCompleted(true);
    setIsActive(false);
    setAwaitingConfirmation(false);
    stopSpeech();
    
    setTimeout(() => {
      if (onNextStep) {
        onNextStep();
      }
    }, 1500);
  };

  // Helper functions
  const formatTime = (date) => date.toLocaleTimeString('en-US', { 
    hour12: true, 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  const formatActiveTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getStepStatus = () => {
    if (stepCompleted) return '#22c55e';
    if (isActive) return '#f59e0b';
    return '#6b7280';
  };

  const getStatusText = () => {
    if (stepCompleted) return 'AIRWAY OPENED';
    if (isActive) return 'OPENING AIRWAY...';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      {/* Header */}
      <Animated.View style={[headerStyle, styles.header]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 4 - OPEN AIRWAY</Text>
        <View style={styles.placeholder} />
      </Animated.View>

      {/* Background Elements */}
      <View style={styles.backgroundGradient}>
        <View style={styles.backgroundOverlay} />
      </View>

      {/* Scrollable Content */}
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Status Card */}
          <Animated.View style={[cardStyle, styles.statusCard]}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "head-snowflake"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Airway Management</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </Animated.View>

          {/* Main Action Card */}
          <Animated.View style={[cardStyle, styles.mainCard]}>
            <View style={styles.stepHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>4</Text>
              </View>
              <Text style={styles.stepTitle}>Open Airway</Text>
            </View>

            <View style={styles.instructionContainer}>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="head-snowflake" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Place in "sniffing" position</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="rotate-3d" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Slight head tilt</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="airballoon" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Ensure proper airway alignment</Text>
              </View>
            </View>

            {/* YES/NO Buttons when awaiting confirmation */}
            {awaitingConfirmation && (
              <View style={styles.confirmationButtons}>
                <Text style={styles.confirmationText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Have you opened the airway properly?"}
                </Text>
                <View style={styles.buttonRow}>
                  <TouchableOpacity onPress={handleConfirmYes} style={[styles.actionButton, styles.yesButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                      <MaterialCommunityIcons name="check" size={24} color="white" />
                      <Text style={styles.buttonText}>✅ YES</Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleConfirmNo} style={[styles.actionButton, styles.noButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#ef4444'}]}>
                      <MaterialCommunityIcons name="refresh" size={24} color="white" />
                      <Text style={styles.buttonText}>🔄 NO</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Animated.View>

          {/* Timer Card */}
          {isActive && (
            <Animated.View style={[cardStyle, styles.timerCard]}>
              <View style={styles.timerContainer}>
                <Ionicons name="timer" size={24} color={getTimerColor(activeTime)} />
                <Text style={[styles.timerText, { color: getTimerColor(activeTime) }]}>{formatActiveTime(activeTime)}</Text>
                <Text style={styles.timerLabel}>Step Duration</Text>
              </View>
            </Animated.View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e40af',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  placeholder: {
    width: 40,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1e40af',
  },
  backgroundOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 100,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  statusCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 4,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  mainCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  stepNumber: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  instructionContainer: {
    marginBottom: 20,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  instructionText: {
    fontSize: 16,
    color: '#374151',
    marginLeft: 12,
    flex: 1,
  },
  confirmationButtons: {
    marginVertical: 20,
    alignItems: 'center',
  },
  confirmationText: {
    color: '#374151',
    fontSize: 16,
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  actionButton: {
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  yesButton: {
    flex: 0.45,
  },
  noButton: {
    flex: 0.45,
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  timerCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  timerContainer: {
    alignItems: 'center',
  },
  timerText: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    marginVertical: 5,
  },
  timerLabel: {
    color: 'rgba(245, 158, 11, 0.7)',
    fontSize: 12,
  },
});

export default Step4;
