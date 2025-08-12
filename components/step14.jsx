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

const Step14 = ({ onNavigateBack, onNextStep }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [awaitingConfirmation, setAwaitingConfirmation] = React.useState(false);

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
    
    const instruction = "Step 14: Monitor chest rise. Ensure visible chest inflation with each positive pressure breath. Look for bilateral chest movement. Is there visible chest rise with each ventilation?";
    setIsSpeaking(true);
    setAwaitingConfirmation(true);
    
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

  const handleConfirmYes = () => {
    stopSpeech();
    setAwaitingConfirmation(false);
    handleCompleteStep();
  };

  const handleConfirmNo = () => {
    stopSpeech();
    setAwaitingConfirmation(false);
    setTimeout(() => speakInstructions(), 1000);
  };

  const handleStartStep = () => {
    setIsActive(true);
    setActiveTime(0);
    setTimeout(() => speakInstructions(), 1000);
  };

  const handleCompleteStep = () => {
    setStepCompleted(true);
    setIsActive(false);
    setAwaitingConfirmation(false);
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
    if (stepCompleted) return 'CHEST RISE CONFIRMED';
    if (isActive) return 'MONITORING CHEST RISE...';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 14 - CHEST RISE</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "eye"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Monitor Chest Rise</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>14</Text>
              </View>
              <Text style={styles.stepTitle}>Monitor Chest Rise</Text>
            </View>

            <View style={styles.observationCard}>
              <Text style={styles.observationTitle}>👁️ Visual Assessment</Text>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="eye" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Look for visible chest movement</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="balance" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Check bilateral chest expansion</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="repeat" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Observe consistent rise with each breath</Text>
              </View>
            </View>

            <View style={styles.criteriaCard}>
              <Text style={styles.criteriaTitle}>✓ Good Chest Rise Criteria</Text>
              <View style={styles.criteriaRow}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                <Text style={styles.criteriaText}>• Visible inflation with each breath</Text>
              </View>
              <View style={styles.criteriaRow}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                <Text style={styles.criteriaText}>• Equal movement on both sides</Text>
              </View>
              <View style={styles.criteriaRow}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                <Text style={styles.criteriaText}>• Gentle, not excessive expansion</Text>
              </View>
            </View>

            <View style={styles.troubleshootCard}>
              <Text style={styles.troubleshootTitle}>🔧 If No Chest Rise</Text>
              <View style={styles.troubleshootRow}>
                <MaterialCommunityIcons name="wrench" size={20} color="#ef4444" />
                <Text style={styles.troubleshootText}>• Check mask seal</Text>
              </View>
              <View style={styles.troubleshootRow}>
                <MaterialCommunityIcons name="wrench" size={20} color="#ef4444" />
                <Text style={styles.troubleshootText}>• Reposition head/neck</Text>
              </View>
              <View style={styles.troubleshootRow}>
                <MaterialCommunityIcons name="wrench" size={20} color="#ef4444" />
                <Text style={styles.troubleshootText}>• Increase pressure slightly</Text>
              </View>
            </View>

            {awaitingConfirmation && (
              <View style={styles.confirmationButtons}>
                <Text style={styles.confirmationText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Is there visible chest rise with each ventilation?"}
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
          </View>

          {isActive && (
            <View style={styles.timerCard}>
              <View style={styles.timerContainer}>
                <Ionicons name="timer" size={24} color={getTimerColor(activeTime)} />
                <Text style={[styles.timerText, { color: getTimerColor(activeTime) }]}>{formatActiveTime(activeTime)}</Text>
                <Text style={styles.timerLabel}>Observation Time</Text>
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
  observationCard: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  observationTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e40af', marginBottom: 15 },
  criteriaCard: { backgroundColor: '#f0fdf4', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#22c55e' },
  criteriaTitle: { fontSize: 16, fontWeight: 'bold', color: '#166534', marginBottom: 15 },
  criteriaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  criteriaText: { fontSize: 14, color: '#166534', marginLeft: 8, flex: 1 },
  troubleshootCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#ef4444' },
  troubleshootTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 15 },
  troubleshootRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  troubleshootText: { fontSize: 14, color: '#dc2626', marginLeft: 8, flex: 1 },
  instructionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  instructionText: { fontSize: 14, color: '#374151', marginLeft: 12, flex: 1 },
  confirmationButtons: { marginVertical: 20, alignItems: 'center' },
  confirmationText: { color: '#374151', fontSize: 16, marginBottom: 15, textAlign: 'center', fontWeight: '600' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
  actionButton: { borderRadius: 25, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  yesButton: { flex: 0.45 },
  noButton: { flex: 0.45 },
  buttonInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, paddingHorizontal: 20 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  timerCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  timerContainer: { alignItems: 'center' },
  timerText: { fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace', marginVertical: 5 },
  timerLabel: { color: 'rgba(245, 158, 11, 0.7)', fontSize: 12 },
});

export default Step14;
