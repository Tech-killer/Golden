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

const Step3 = ({ onNavigateBack, onNextStep, onSkipToStep21 }) => {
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
  const cardAnimation = useSharedValue(0);

  // Get timer color based on elapsed time
  const getTimerColor = (seconds) => {
    if (seconds <= 60) return '#22c55e';
    else if (seconds <= 120) return '#f59e0b';
    else if (seconds <= 180) return '#ef4444';
    else return '#dc2626';
  };

  // Animated styles
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.3 }],
    opacity: 0.4 + pulse.value * 0.6
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }]
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardAnimation.value,
    transform: [{ translateY: (1 - cardAnimation.value) * 30 }]
  }));

  // Timer and animations
  useEffect(() => {
    let interval;
    if (isActive && !stepCompleted) {
      interval = setInterval(() => setActiveTime(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, stepCompleted]);

  useEffect(() => {
    if (isActive && !stepCompleted) {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1000, easing: Easing.bezier(0.4, 0, 0.6, 1) }),
          withTiming(0, { duration: 1000, easing: Easing.bezier(0.4, 0, 0.6, 1) })
        ),
        -1
      );
    }
    cardAnimation.value = withTiming(1, { duration: 500 });
  }, [isActive, stepCompleted]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  // Auto-start step when component mounts
  useEffect(() => {
    // Automatically start the step when component loads
    setTimeout(() => {
      handleStartStep();
    }, 500);
  }, []);

  // Speech functions
  const speakInstructions = () => {
    if (!speechEnabled) return;
    
    const instruction = "Step 3: Check tone and cry. Quickly assess muscle tone and whether baby cries. Is the baby breathing or crying with good tone?";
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
    setStepCompleted(true);
    setIsActive(false);
    // Skip to Step 21 if breathing/crying with good tone
    setTimeout(() => {
      if (onSkipToStep21) {
        onSkipToStep21();
      }
    }, 1500);
  };

  const handleConfirmNo = () => {
    stopSpeech();
    setAwaitingConfirmation(false);
    handleCompleteStep();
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
    
    // Continue to next step
    setTimeout(() => {
      if (onNextStep) {
        onNextStep();
      }
    }, 1500);
  };

  const formatActiveTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 3 - CHECK TONE & CRY</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          
          {/* Step Card */}
          <Animated.View style={[cardStyle, styles.stepCard]}>
            <View style={styles.stepHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>3</Text>
              </View>
              <View style={styles.stepInfo}>
                <Text style={styles.stepTitle}>Check Tone & Cry</Text>
                <Text style={styles.stepSubtitle}>Assess muscle tone and crying</Text>
              </View>
            </View>

            <View style={styles.instructionContainer}>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="arm-flex" size={24} color="#f59e0b" />
                <Text style={styles.instructionText}>Quickly assess muscle tone</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="baby-face" size={24} color="#f59e0b" />
                <Text style={styles.instructionText}>Check if baby cries</Text>
              </View>
              <View style={styles.promptRow}>
                <MaterialCommunityIcons name="help-circle" size={24} color="#3b82f6" />
                <Text style={styles.promptText}>Breathing/crying with good tone?</Text>
              </View>
              <View style={styles.outcomeContainer}>
                <View style={styles.outcomeRow}>
                  <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                  <Text style={styles.outcomeText}>YES → Go to Step 21</Text>
                </View>
                <View style={styles.outcomeRow}>
                  <MaterialCommunityIcons name="arrow-right-circle" size={20} color="#ef4444" />
                  <Text style={styles.outcomeText}>NO → Continue to Step 4</Text>
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            {!isActive && !stepCompleted && (
              <Animated.View style={[buttonStyle, styles.buttonContainer]}>
                <TouchableOpacity onPress={handleStartStep} style={styles.actionButton}>
                  <View style={[styles.buttonInner, {backgroundColor: '#3b82f6'}]}>
                    <MaterialCommunityIcons name="play-circle" size={28} color="white" />
                    <Text style={styles.buttonText}>START ASSESSMENT</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            )}

            {/* YES/NO Buttons when awaiting speech confirmation */}
            {awaitingConfirmation && (
              <Animated.View style={[cardStyle, styles.confirmationCard]}>
                <View style={styles.confirmationContent}>
                  <View style={styles.speechIndicator}>
                    {isSpeaking ? (
                      <View style={styles.speakingContainer}>
                        <MaterialCommunityIcons name="volume-high" size={32} color="#3b82f6" />
                        <Text style={styles.speakingText}>🔊 Reading instructions...</Text>
                      </View>
                    ) : (
                      <View style={styles.questionContainer}>
                        <MaterialCommunityIcons name="help-circle" size={32} color="#f59e0b" />
                        <Text style={styles.questionText}>Breathing/crying with good tone?</Text>
                      </View>
                    )}
                  </View>
                  
                  <View style={styles.buttonRow}>
                    <TouchableOpacity 
                      onPress={handleConfirmYes} 
                      style={[styles.confirmButton, styles.yesButton]}
                      activeOpacity={0.8}
                    >
                      <View style={styles.yesButtonInner}>
                        <MaterialCommunityIcons name="check-circle" size={28} color="white" />
                        <Text style={styles.confirmButtonText}>✅ YES</Text>
                        <Text style={styles.confirmButtonSubtext}>Go to Step 21</Text>
                      </View>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      onPress={handleConfirmNo} 
                      style={[styles.confirmButton, styles.noButton]}
                      activeOpacity={0.8}
                    >
                      <View style={styles.noButtonInner}>
                        <MaterialCommunityIcons name="arrow-right-circle" size={28} color="white" />
                        <Text style={styles.confirmButtonText}>🔄 NO</Text>
                        <Text style={styles.confirmButtonSubtext}>Continue Protocol</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </Animated.View>
            )}

            {stepCompleted && (
              <View style={styles.completedContainer}>
                <MaterialCommunityIcons name="check-circle" size={48} color="#22c55e" />
                <Text style={styles.completedText}>Assessment Complete!</Text>
                <Text style={styles.completedSubtext}>Proceeding based on assessment...</Text>
              </View>
            )}
          </Animated.View>

          {/* Timer */}
          {isActive && (
            <Animated.View style={[cardStyle, styles.timerCard]}>
              <View style={styles.timerContainer}>
                <Ionicons name="timer" size={24} color={getTimerColor(activeTime)} />
                <Text style={[styles.timerText, { color: getTimerColor(activeTime) }]}>{formatActiveTime(activeTime)}</Text>
                <Text style={styles.timerLabel}>Assessment Time</Text>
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
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  content: {
    padding: 20,
  },
  stepCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f59e0b',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  stepNumber: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 5,
  },
  stepSubtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  instructionContainer: {
    marginBottom: 25,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  instructionText: {
    fontSize: 16,
    color: '#374151',
    marginLeft: 15,
    flex: 1,
  },
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  promptText: {
    fontSize: 17,
    color: '#3b82f6',
    marginLeft: 15,
    flex: 1,
    fontWeight: '600',
  },
  outcomeContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 10,
    padding: 15,
  },
  outcomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  outcomeText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 10,
    fontWeight: '500',
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  actionButton: {
    width: '100%',
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 25,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  confirmationCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 25,
    marginVertical: 20,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  confirmationContent: {
    alignItems: 'center',
  },
  speechIndicator: {
    marginBottom: 25,
    alignItems: 'center',
  },
  speakingContainer: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  speakingText: {
    color: '#3b82f6',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  questionContainer: {
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  questionText: {
    color: '#f59e0b',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 15,
  },
  confirmButton: {
    flex: 1,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  yesButton: {
    backgroundColor: '#22c55e',
  },
  noButton: {
    backgroundColor: '#ef4444',
  },
  yesButtonInner: {
    backgroundColor: '#22c55e',
    paddingVertical: 18,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  noButtonInner: {
    backgroundColor: '#ef4444',
    paddingVertical: 18,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
  },
  confirmButtonSubtext: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 3,
  },
  completedContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  completedText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#22c55e',
    marginTop: 10,
  },
  completedSubtext: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 5,
  },
  timerCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timerContainer: {
    alignItems: 'center',
  },
  timerText: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    marginTop: 5,
  },
  timerLabel: {
    color: 'rgba(245, 158, 11, 0.7)',
    fontSize: 12,
    marginTop: 5,
  },
});

export default Step3;
