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

const Step22 = ({ onNavigateBack, onNextStep, onSkipToStep21 }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [compressionTimer, setCompressionTimer] = React.useState(60);
  const [timerStarted, setTimerStarted] = React.useState(false);
  const [awaitingHRAssessment, setAwaitingHRAssessment] = React.useState(false);

  const getTimerColor = (seconds) => {
    if (seconds <= 60) return '#22c55e';
    else if (seconds <= 120) return '#f59e0b';
    else if (seconds <= 180) return '#ef4444';
    else return '#dc2626';
  };

  const getCompressionColor = (seconds) => {
    if (seconds > 40) return '#22c55e';
    else if (seconds > 20) return '#f59e0b';
    else return '#ef4444';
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
    let timerInterval = null;
    if (timerStarted && compressionTimer > 0) {
      timerInterval = setInterval(() => {
        setCompressionTimer(prev => {
          if (prev <= 1) {
            setTimerStarted(false);
            setAwaitingHRAssessment(true);
            speakHRAssessment();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerInterval);
  }, [timerStarted, compressionTimer]);

  useEffect(() => {
    setTimeout(() => {
      handleStartStep();
    }, 500);
  }, []);

  const speakInstructions = () => {
    if (!speechEnabled) return;
    
    const instruction = "Step 22: Begin chest compressions with ventilation. Use 3 to 1 ratio - 90 compressions plus 30 breaths per minute. Starting 60-second compression timer now.";
    setIsSpeaking(true);
    
    Speech.speak(instruction, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
      onDone: () => {
        setIsSpeaking(false);
        setTimeout(() => startCompressionTimer(), 1000);
      },
      onStopped: () => setIsSpeaking(false)
    });
  };

  const speakHRAssessment = () => {
    if (!speechEnabled) return;
    
    const instruction = "60 seconds of compressions complete. Check heart rate now. Is heart rate greater than 60 beats per minute?";
    setIsSpeaking(true);
    
    Speech.speak(instruction, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false)
    });
  };

  const startCompressionTimer = () => {
    setTimerStarted(true);
    setCompressionTimer(60);
  };

  const stopSpeech = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const handleHROver60 = () => {
    stopSpeech();
    setAwaitingHRAssessment(false);
    setStepCompleted(true);
    setIsActive(false);
    
    // Skip to Step 21 - Final stabilization
    setTimeout(() => {
      if (onSkipToStep21) onSkipToStep21();
    }, 1500);
  };

  const handleHRUnder60 = () => {
    stopSpeech();
    setAwaitingHRAssessment(false);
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
    setAwaitingHRAssessment(false);
    setTimerStarted(false);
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
    if (isActive) return '#ef4444';
    return '#6b7280';
  };

  const getStatusText = () => {
    if (stepCompleted) return 'COMPRESSIONS COMPLETE';
    if (awaitingHRAssessment) return 'ASSESSING HEART RATE...';
    if (timerStarted) return 'COMPRESSIONS IN PROGRESS...';
    if (isActive) return 'STARTING COMPRESSIONS...';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#ef4444" />
      
      <View style={[styles.header, { backgroundColor: '#ef4444' }]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 22 - COMPRESSIONS</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "heart-pulse"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Chest Compressions + Ventilation</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          {timerStarted && (
            <View style={styles.timerDisplayCard}>
              <View style={styles.bigTimerContainer}>
                <Text style={[styles.bigTimerText, { color: getCompressionColor(compressionTimer) }]}>
                  {compressionTimer}
                </Text>
                <Text style={styles.bigTimerLabel}>SECONDS REMAINING</Text>
                <Text style={styles.compressionRatio}>3:1 RATIO - 90 COMPRESSIONS + 30 BREATHS/MIN</Text>
              </View>
            </View>
          )}

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepBadge, { backgroundColor: '#ef4444' }]}>
                <Text style={styles.stepNumber}>22</Text>
              </View>
              <Text style={styles.stepTitle}>Chest Compressions</Text>
            </View>

            <View style={styles.criticalCard}>
              <Text style={styles.criticalTitle}>🚨 CRITICAL INTERVENTION</Text>
              <Text style={styles.criticalText}>
                Heart rate less than 60 bpm despite effective PPV - chest compressions required
              </Text>
            </View>

            <View style={styles.techniqueCard}>
              <Text style={styles.techniqueTitle}>👐 Compression Technique</Text>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="hand-back-left" size={24} color="#ef4444" />
                <Text style={styles.instructionText}>Two-thumb technique (preferred)</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="ruler" size={24} color="#ef4444" />
                <Text style={styles.instructionText}>Compress lower third of sternum</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="arrow-down" size={24} color="#ef4444" />
                <Text style={styles.instructionText}>Depth: 1/3 anterior-posterior diameter</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="speedometer" size={24} color="#ef4444" />
                <Text style={styles.instructionText}>Rate: 90 compressions + 30 breaths/min</Text>
              </View>
            </View>

            <View style={styles.ratioCard}>
              <Text style={styles.ratioTitle}>📊 3:1 Ratio Details</Text>
              <View style={styles.ratioRow}>
                <MaterialCommunityIcons name="numeric-3-circle" size={20} color="#3b82f6" />
                <Text style={styles.ratioText}>3 chest compressions</Text>
              </View>
              <View style={styles.ratioRow}>
                <MaterialCommunityIcons name="numeric-1-circle" size={20} color="#22c55e" />
                <Text style={styles.ratioText}>1 positive pressure breath</Text>
              </View>
              <View style={styles.ratioRow}>
                <MaterialCommunityIcons name="repeat" size={20} color="#f59e0b" />
                <Text style={styles.ratioText}>Coordinate with ventilator</Text>
              </View>
            </View>

            {awaitingHRAssessment && (
              <View style={styles.confirmationButtons}>
                <Text style={styles.confirmationText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "After 60 seconds: Is heart rate > 60 bpm?"}
                </Text>
                <View style={styles.buttonColumn}>
                  <TouchableOpacity onPress={handleHROver60} style={[styles.actionButton, styles.goodButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                      <MaterialCommunityIcons name="heart" size={24} color="white" />
                      <Text style={styles.buttonText}>✅ YES - HR {'>'}60</Text>
                      <Text style={styles.buttonSubtext}>→ Skip to Stabilization (Step 21)</Text>
                    </View>
                  </TouchableOpacity>
                  
                  <TouchableOpacity onPress={handleHRUnder60} style={[styles.actionButton, styles.criticalButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#ef4444'}]}>
                      <MaterialCommunityIcons name="alert-circle" size={24} color="white" />
                      <Text style={styles.buttonText}>❌ NO - HR ≤ 60</Text>
                      <Text style={styles.buttonSubtext}>→ Prepare Vascular Access</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>

          {isActive && (
            <View style={styles.activeTimerCard}>
              <View style={styles.timerContainer}>
                <Ionicons name="timer" size={24} color={getTimerColor(activeTime)} />
                <Text style={[styles.timerText, { color: getTimerColor(activeTime) }]}>{formatActiveTime(activeTime)}</Text>
                <Text style={styles.timerLabel}>Total Step Time</Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ef4444' },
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
  statusTitle: { fontSize: 18, fontWeight: 'bold', color: '#ef4444', marginBottom: 4 },
  statusText: { fontSize: 14, fontWeight: '600' },
  timerDisplayCard: { backgroundColor: 'white', borderRadius: 15, padding: 30, marginBottom: 20, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 8 },
  bigTimerContainer: { alignItems: 'center' },
  bigTimerText: { fontSize: 72, fontWeight: 'bold', fontFamily: 'monospace' },
  bigTimerLabel: { fontSize: 16, fontWeight: 'bold', color: '#6b7280', marginTop: 10 },
  compressionRatio: { fontSize: 14, fontWeight: 'bold', color: '#ef4444', marginTop: 5 },
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#ef4444' },
  criticalCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#ef4444' },
  criticalTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 10 },
  criticalText: { fontSize: 14, color: '#991b1b', lineHeight: 20 },
  techniqueCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#ef4444' },
  techniqueTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 15 },
  ratioCard: { backgroundColor: '#f8fafc', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  ratioTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 15 },
  ratioRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  ratioText: { fontSize: 14, color: '#374151', marginLeft: 8, fontWeight: '600' },
  instructionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  instructionText: { fontSize: 14, color: '#374151', marginLeft: 12, flex: 1 },
  confirmationButtons: { marginVertical: 20, alignItems: 'center' },
  confirmationText: { color: '#374151', fontSize: 16, marginBottom: 20, textAlign: 'center', fontWeight: '600' },
  buttonColumn: { width: '100%', gap: 15 },
  actionButton: { borderRadius: 15, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  goodButton: { marginBottom: 10 },
  criticalButton: {},
  buttonInner: { alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 20 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  buttonSubtext: { color: 'rgba(255,255,255,0.9)', fontSize: 12, fontStyle: 'italic' },
  activeTimerCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  timerContainer: { alignItems: 'center' },
  timerText: { fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace', marginVertical: 5 },
  timerLabel: { color: 'rgba(245, 158, 11, 0.7)', fontSize: 12 },
});

export default Step22;
