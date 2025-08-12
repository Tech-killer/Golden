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

const Step9 = ({ onNavigateBack, onNextStep, onSkipToStep21 }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [awaitingBreathingCheck, setAwaitingBreathingCheck] = React.useState(false);

  const getTimerColor = (seconds) => {
    if (seconds <= 60) return '#22c55e';
    else if (seconds <= 120) return '#f59e0b';
    else if (seconds <= 180) return '#ef4444';
    else return '#dc2626';
  };

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setActiveTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    setTimeout(() => {
      handleStartStep();
    }, 500);
  }, []);

  const speakInstructions = () => {
    if (!speechEnabled) return;
    
    const instruction = "Step 9: Breathing assessment. Is spontaneous breathing present now? Check for regular chest rise and fall, breathing sounds, and respiratory effort.";
    setIsSpeaking(true);
    setAwaitingBreathingCheck(true);
    
    Speech.speak(instruction, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false)
    });
  };

  const stopSpeech = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const handleBreathingPresent = () => {
    stopSpeech();
    setAwaitingBreathingCheck(false);
    setStepCompleted(true);
    setIsActive(false);
    
    // Skip to Step 21 - Final stabilization
    setTimeout(() => {
      if (onSkipToStep21) onSkipToStep21();
    }, 1500);
  };

  const handleBreathingAbsent = () => {
    stopSpeech();
    setAwaitingBreathingCheck(false);
    handleCompleteStep();
  };

  const handleStartStep = () => {
    setIsActive(true);
    setActiveTime(0);
    setTimeout(() => speakInstructions(), 1000);
  };

  const handleCompleteStep = () => {
    setStepCompleted(true);
    setIsActive(false);
    setAwaitingBreathingCheck(false);
    stopSpeech();
    
    setTimeout(() => {
      if (onNextStep) onNextStep();
    }, 1500);
  };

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
    if (stepCompleted) return 'BREATHING ASSESSED';
    if (isActive) return 'CHECKING BREATHING...';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 9 - BREATHING CHECK</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "lungs"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Spontaneous Breathing Check</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>9</Text>
              </View>
              <Text style={styles.stepTitle}>Breathing Assessment</Text>
            </View>

            <View style={styles.criticalPrompt}>
              <Text style={styles.promptTitle}>🫁 CRITICAL ASSESSMENT</Text>
              <Text style={styles.promptQuestion}>"Is spontaneous breathing present now?"</Text>
            </View>

            <View style={styles.checklistCard}>
              <Text style={styles.checklistTitle}>✓ Breathing Assessment Checklist</Text>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="eye" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Look for regular chest rise and fall</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="ear-hearing" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Listen for breathing sounds</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="speedometer" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Check respiratory effort and rate</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="heart-pulse" size={24} color="#22c55e" />
                <Text style={styles.instructionText}>Assess overall respiratory status</Text>
              </View>
            </View>

            <View style={styles.pathwayCard}>
              <Text style={styles.pathwayTitle}>🔄 Decision Pathways</Text>
              <View style={styles.pathwayOption}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                <Text style={styles.pathwayText}>YES → Go to Step 21 (Stabilization)</Text>
              </View>
              <View style={styles.pathwayOption}>
                <MaterialCommunityIcons name="alert-circle" size={20} color="#ef4444" />
                <Text style={styles.pathwayText}>NO → Continue to PPV Equipment (Step 10)</Text>
              </View>
            </View>

            {awaitingBreathingCheck && (
              <View style={styles.confirmationButtons}>
                <Text style={styles.confirmationText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Is spontaneous breathing present now?"}
                </Text>
                <View style={styles.buttonColumn}>
                  <TouchableOpacity onPress={handleBreathingPresent} style={[styles.actionButton, styles.yesButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                      <MaterialCommunityIcons name="check-circle" size={24} color="white" />
                      <Text style={styles.buttonText}>✅ YES - BREATHING PRESENT</Text>
                      <Text style={styles.buttonSubtext}>→ Skip to Stabilization (Step 21)</Text>
                    </View>
                  </TouchableOpacity>
                  
                  <TouchableOpacity onPress={handleBreathingAbsent} style={[styles.actionButton, styles.noButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#ef4444'}]}>
                      <MaterialCommunityIcons name="alert-circle" size={24} color="white" />
                      <Text style={styles.buttonText}>❌ NO - NO BREATHING</Text>
                      <Text style={styles.buttonSubtext}>→ Prepare PPV Equipment</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>

          {isActive && (
            <View style={styles.timerCard}>
              <View style={styles.timerContainer}>
                <Ionicons name="timer" size={24} color={getTimerColor(activeTime)} />
                <Text style={[styles.timerText, { color: getTimerColor(activeTime) }]}>{formatActiveTime(activeTime)}</Text>
                <Text style={styles.timerLabel}>Assessment Time</Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1e40af' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20 },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  placeholder: { width: 40 },
  scrollContainer: { flexGrow: 1, paddingBottom: 100 },
  content: { flex: 1, padding: 20 },
  statusCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  statusHeader: { flexDirection: 'row', alignItems: 'center' },
  statusIndicator: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  statusInfo: { flex: 1 },
  statusTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e40af', marginBottom: 4 },
  statusText: { fontSize: 14, fontWeight: '600' },
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#1e40af' },
  criticalPrompt: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#ef4444' },
  promptTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 10 },
  promptQuestion: { fontSize: 18, fontWeight: 'bold', color: '#1e40af', fontStyle: 'italic' },
  checklistCard: { backgroundColor: '#f0f9ff', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  checklistTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e40af', marginBottom: 15 },
  instructionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  instructionText: { fontSize: 16, color: '#374151', marginLeft: 12, flex: 1 },
  pathwayCard: { backgroundColor: '#f9fafb', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  pathwayTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 15 },
  pathwayOption: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  pathwayText: { fontSize: 14, color: '#374151', marginLeft: 8, fontWeight: '600' },
  confirmationButtons: { marginVertical: 20, alignItems: 'center' },
  confirmationText: { color: '#374151', fontSize: 16, marginBottom: 20, textAlign: 'center', fontWeight: '600' },
  buttonColumn: { width: '100%', gap: 15 },
  actionButton: { borderRadius: 15, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  yesButton: { marginBottom: 10 },
  noButton: {},
  buttonInner: { alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 20 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  buttonSubtext: { color: 'rgba(255,255,255,0.9)', fontSize: 12, fontStyle: 'italic' },
  timerCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  timerContainer: { alignItems: 'center' },
  timerText: { fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace', marginVertical: 5 },
  timerLabel: { color: 'rgba(245, 158, 11, 0.7)', fontSize: 12 },
});

export default Step9;
