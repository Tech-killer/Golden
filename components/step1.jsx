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
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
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

const Step1 = ({ onNavigateBack, onNextStep }) => {
  // State management
  const [isActive, setIsActive] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(new Date());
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

  // Get timer color based on elapsed time (green for first minute, then changes)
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
    transform: [{ translateY: floatingAnimation.value * 10 }]
  }));

  const statusGlowStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + statusGlow.value * 0.7,
    transform: [{ scale: 1 + statusGlow.value * 0.1 }]
  }));

  const checkmarkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkmarkScale.value }]
  }));

  // Effects
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let interval;
    if (isActive && !stepCompleted) {
      interval = setInterval(() => setActiveTime(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, stepCompleted]);

  useEffect(() => {
    headerAnimation.value = withDelay(200, withSpring(1, { damping: 15 }));
    cardAnimation.value = withDelay(400, withSpring(1, { damping: 12 }));
    floatingAnimation.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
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
        true
      );
      statusGlow.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 2000 }),
          withTiming(0.5, { duration: 2000 })
        ),
        -1,
        true
      );
    } else {
      pulse.value = 0;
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
    // Automatically start the step when component loads
    setTimeout(() => {
      handleStartStep();
    }, 500);
  }, []);

  // Speech functions
  const speakInstructions = () => {
    if (!speechEnabled) return;
    
    const instruction = "Step 1: Position newborn. Place baby on warm surface or chest, dry immediately. Have you completed this step?";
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
    // Restart instructions after a brief pause
    setTimeout(() => {
      speakInstructions();
    }, 1000);
  };

  // Handlers
  const handleStartStep = () => {
    buttonScale.value = withSequence(withSpring(0.95), withSpring(1));
    setIsActive(true);
    setActiveTime(0);
    // Start reading instructions after a brief delay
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
    
    // Automatically navigate to next step after brief confirmation
    setTimeout(() => {
      if (onNextStep) {
        onNextStep();
      }
    }, 1500);
  };

  const handleNextStep = () => {
    if (onNextStep) {
      onNextStep();
    }
  };
  const handleReset = () => {
    setStepCompleted(false);
    setIsActive(false);
    setActiveTime(0);
    setAwaitingConfirmation(false);
    stopSpeech();
    // Navigate back to Home
    if (onNavigateBack) {
      onNavigateBack();
    }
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

  const getStatusColor = () => {
    if (stepCompleted) return '#22c55e';
    if (isActive) return '#f59e0b';
    return '#9ca3af';
  };

  const getStatusText = () => {
    if (stepCompleted) return 'POSITIONING COMPLETE';
    if (isActive) return 'STEP IN PROGRESS';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1b3e" />
      
      {/* Background Elements */}
      <View style={styles.backgroundGradient}>
        <View style={styles.backgroundOverlay} />
      </View>

      {/* Floating Background Elements */}
      <View style={styles.floatingContainer}>
        <Animated.View style={[floatingStyle, styles.floatingElement1]}>
          <Svg width={width * 0.6} height={width * 0.6}>
            <Defs>
              <LinearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                <Stop offset="100%" stopColor="rgba(147, 51, 234, 0.1)" />
              </LinearGradient>
            </Defs>
            <Circle cx={width * 0.3} cy={width * 0.3} r={width * 0.25} fill="url(#grad1)" />
          </Svg>
        </Animated.View>

        <Animated.View style={[floatingStyle, styles.floatingElement2]}>
          <Svg width={width * 0.5} height={width * 0.5}>
            <Circle cx={width * 0.25} cy={width * 0.25} r={width * 0.2} fill="rgba(99, 102, 241, 0.08)" />
          </Svg>
        </Animated.View>
      </View>

      {/* Scrollable Content */}
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Status Bar */}
        <Animated.View style={[headerStyle, styles.topStatusBar]}>
          <View style={styles.statusRow}>
            <View style={styles.statusLeft}>
              <View style={[styles.onlineIndicator, { backgroundColor: getStatusColor() }]} />
              <Text style={[styles.onlineText, { color: getStatusColor() }]}>Step 1 Active</Text>
            </View>
            <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
          </View>
          
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Position Newborn</Text>
            <View style={styles.connectionStatus}>
              {isActive && (
                <>
                  <Ionicons name="timer-outline" size={16} color="rgba(255,255,255,0.7)" />
                  <Text style={styles.connectionText}>{formatActiveTime(activeTime)}</Text>
                </>
              )}
            </View>
          </View>
        </Animated.View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          {/* Step Number Badge */}
          <Animated.View style={[cardStyle, styles.stepBadge]}>
            <Text style={styles.stepNumber}>1</Text>
            <Text style={styles.stepTotal}>/ 5</Text>
          </Animated.View>

          {/* Central Card */}
          <Animated.View style={[cardStyle, styles.centralCard]}>
            <View style={styles.iconContainer}>
              {(isActive || stepCompleted) && (
                <Animated.View style={[statusGlowStyle, styles.outerGlow]}>
                  <Svg width={160} height={160}>
                    <Circle
                      cx={80}
                      cy={80}
                      r={70}
                      fill="none"
                      stroke={`rgba(${stepCompleted ? '34, 197, 94' : '245, 158, 11'}, 0.3)`}
                      strokeWidth="2"
                    />
                  </Svg>
                </Animated.View>
              )}
              
              <View style={styles.mainIconContainer}>
                {isActive && !stepCompleted && (
                  <Animated.View style={[pulseStyle, styles.pulseOverlay]}>
                    <View style={[styles.pulseCircle, { backgroundColor: 'rgba(245, 158, 11, 0.2)' }]} />
                  </Animated.View>
                )}

                {stepCompleted && (
                  <Animated.View style={[checkmarkStyle, styles.checkmarkOverlay]}>
                    <View style={styles.checkmarkCircle} />
                  </Animated.View>
                )}
                
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "baby-face"} 
                  size={48} 
                  color={stepCompleted ? "#22c55e" : isActive ? "#f59e0b" : "#ffffff"} 
                />
              </View>
            </View>
            
            <Text style={styles.mainTitle}>Position Newborn</Text>
            <Text style={styles.subtitle}>Place on warm surface, dry immediately</Text>
            
            <View style={styles.statusIndicator}>
              <View style={styles.statusDotContainer}>
                <View style={[styles.statusDot, {backgroundColor: getStatusColor()}]} />
                {(isActive || stepCompleted) && (
                  <Animated.View style={[pulseStyle, styles.statusPulse]}>
                    <View style={[styles.statusPulseCircle, { 
                      backgroundColor: `rgba(${stepCompleted ? '34, 197, 94' : '245, 158, 11'}, 0.3)` 
                    }]} />
                  </Animated.View>
                )}
              </View>
              <Text style={styles.statusText}>{getStatusText()}</Text>
            </View>
          </Animated.View>

          {/* Instructions Card */}
          <Animated.View style={[cardStyle, styles.instructionsCard]}>
            <Text style={styles.instructionsTitle}>Key Actions:</Text>
            <View style={styles.instructionsList}>
              <View style={styles.instructionItem}>
                <MaterialCommunityIcons name="circle-medium" size={20} color="#60a5fa" />
                <Text style={styles.instructionText}>Place baby on warm surface or chest</Text>
              </View>
              <View style={styles.instructionItem}>
                <MaterialCommunityIcons name="circle-medium" size={20} color="#60a5fa" />
                <Text style={styles.instructionText}>Begin drying immediately</Text>
              </View>
              <View style={styles.instructionItem}>
                <MaterialCommunityIcons name="circle-medium" size={20} color="#60a5fa" />
                <Text style={styles.instructionText}>Ensure proper positioning</Text>
              </View>
              <View style={styles.instructionItem}>
                <MaterialCommunityIcons name="circle-medium" size={20} color="#60a5fa" />
                <Text style={styles.instructionText}>Remove wet linens, maintain warmth</Text>
              </View>
            </View>
          </Animated.View>

          {/* Action Buttons */}
          <View style={styles.buttonsContainer}>
            {!isActive && !stepCompleted && (
              <Animated.View style={[buttonStyle, styles.buttonContainer]}>
                <TouchableOpacity onPress={handleStartStep} style={styles.actionButton}>
                  <View style={[styles.buttonInner, {backgroundColor: '#3b82f6'}]}>
                    <MaterialCommunityIcons name="play-circle" size={28} color="white" />
                    <Text style={styles.buttonText}>START STEP 1</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            )}

            {isActive && !stepCompleted && (
              <Animated.View style={[buttonStyle, styles.buttonContainer]}>
                <TouchableOpacity onPress={handleCompleteStep} style={styles.actionButton}>
                  <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                    <MaterialCommunityIcons name="check-circle" size={28} color="white" />
                    <Text style={styles.buttonText}>POSITIONING COMPLETE</Text>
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
                        <Text style={styles.questionText}>Did you complete this step?</Text>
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
                        <Text style={styles.confirmButtonSubtext}>Step Complete</Text>
                      </View>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      onPress={handleConfirmNo} 
                      style={[styles.confirmButton, styles.noButton]}
                      activeOpacity={0.8}
                    >
                      <View style={styles.noButtonInner}>
                        <MaterialCommunityIcons name="refresh-circle" size={28} color="white" />
                        <Text style={styles.confirmButtonText}>🔄 NO</Text>
                        <Text style={styles.confirmButtonSubtext}>Repeat Instructions</Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </Animated.View>
            )}

            {/* Removed Next/Reset buttons - navigation is automatic */}
          </View>

          {/* Timer Display */}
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
    backgroundColor: '#1a1b3e',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1a1b3e',
  },
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(26, 27, 62, 0.9)',
  },
  floatingContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  floatingElement1: {
    position: 'absolute',
    top: height * 0.1,
    right: -width * 0.2,
  },
  floatingElement2: {
    position: 'absolute',
    bottom: height * 0.2,
    left: -width * 0.15,
  },
  topStatusBar: {
    paddingTop: 80,
    paddingHorizontal: 24,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  onlineText: {
    fontSize: 14,
    fontWeight: '500',
  },
  timeText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontFamily: 'monospace',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  connectionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectionText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginLeft: 4,
    fontFamily: 'monospace',
  },
  mainContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  stepBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  stepNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  stepTotal: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.5)',
    marginLeft: 4,
  },
  centralCard: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    position: 'relative',
    marginBottom: 24,
  },
  outerGlow: {
    position: 'absolute',
    top: -20,
    left: -20,
  },
  mainIconContainer: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  pulseOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  pulseCircle: {
    width: '100%',
    height: '100%',
    borderRadius: 64,
  },
  checkmarkOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  checkmarkCircle: {
    width: '100%',
    height: '100%',
    borderRadius: 64,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: 16,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDotContainer: {
    position: 'relative',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusPulse: {
    position: 'absolute',
    top: -8,
    left: -8,
    right: -8,
    bottom: -8,
  },
  statusPulseCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  statusText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 12,
    letterSpacing: 1,
  },
  instructionsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  instructionsTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  instructionsList: {
    gap: 12,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  instructionText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginLeft: 8,
    flex: 1,
  },
  buttonsContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonContainer: {
    width: '100%',
  },
  actionButton: {
    position: 'relative',
    overflow: 'hidden',
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.46,
    shadowRadius: 11.14,
    elevation: 17,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
    letterSpacing: 1,
  },
  timerCard: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
    alignItems: 'center',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  timerText: {
    color: '#f59e0b',
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  timerLabel: {
    color: 'rgba(245, 158, 11, 0.7)',
    fontSize: 12,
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
});

export default Step1;