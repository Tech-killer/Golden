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

const Step17 = ({ onNavigateBack, onNextStep, onSkipToStep21 }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [awaitingAssessment, setAwaitingAssessment] = React.useState(false);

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
    
    const instruction = "Step 17: After MR-SOPA optimization, reassess. Is chest rise visible and heart rate improving? If yes, continue monitoring. If no, prepare for chest compressions.";
    setIsSpeaking(true);
    setAwaitingAssessment(true);
    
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

  const handleImproved = () => {
    stopSpeech();
    setAwaitingAssessment(false);
    setStepCompleted(true);
    setIsActive(false);
    
    // Skip to Step 21 - Final stabilization
    setTimeout(() => {
      if (onSkipToStep21) onSkipToStep21();
    }, 1500);
  };

  const handleNotImproved = () => {
    stopSpeech();
    setAwaitingAssessment(false);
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
    setAwaitingAssessment(false);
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
    if (stepCompleted) return 'REASSESSMENT COMPLETE';
    if (isActive) return 'REASSESSING...';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 17 - REASSESS</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "magnify"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Post-MR-SOPA Assessment</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>17</Text>
              </View>
              <Text style={styles.stepTitle}>Reassess After MR-SOPA</Text>
            </View>

            <View style={styles.criticalPrompt}>
              <Text style={styles.promptTitle}>🔍 REASSESSMENT PROMPT</Text>
              <Text style={styles.promptQuestion}>"Chest rise visible? HR improving?"</Text>
            </View>

            <View style={styles.checklistCard}>
              <Text style={styles.checklistTitle}>✓ Assessment Checklist</Text>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="eye" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Visible chest rise with each breath</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="heart-pulse" size={24} color="#ef4444" />
                <Text style={styles.instructionText}>Heart rate trend (improving/stable/declining)</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="account-outline" size={24} color="#f59e0b" />
                <Text style={styles.instructionText}>Color and tone improvement</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="speedometer" size={24} color="#22c55e" />
                <Text style={styles.instructionText}>Overall clinical response</Text>
              </View>
            </View>

            <View style={styles.decisionCard}>
              <Text style={styles.decisionTitle}>⚡ Decision Matrix</Text>
              <View style={styles.outcomeRow}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                <Text style={styles.outcomeText}>Good chest rise + HR improving → Stabilization</Text>
              </View>
              <View style={styles.outcomeRow}>
                <MaterialCommunityIcons name="alert-circle" size={20} color="#ef4444" />
                <Text style={styles.outcomeText}>Poor response + HR &lt; 60 → Chest compressions</Text>
              </View>
            </View>

            <View style={styles.pathwayCard}>
              <Text style={styles.pathwayTitle}>🔄 Next Steps</Text>
              <View style={styles.pathwayOption}>
                <MaterialCommunityIcons name="trending-up" size={20} color="#22c55e" />
                <Text style={styles.pathwayText}>IMPROVED → Go to Step 21 (Stabilization)</Text>
              </View>
              <View style={styles.pathwayOption}>
                <MaterialCommunityIcons name="trending-down" size={20} color="#ef4444" />
                <Text style={styles.pathwayText}>NOT IMPROVED → Continue to compressions</Text>
              </View>
            </View>

            {awaitingAssessment && (
              <View style={styles.confirmationButtons}>
                <Text style={styles.confirmationText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Is chest rise visible and heart rate improving?"}
                </Text>
                <View style={styles.buttonColumn}>
                  <TouchableOpacity onPress={handleImproved} style={[styles.actionButton, styles.goodButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                      <MaterialCommunityIcons name="trending-up" size={24} color="white" />
                      <Text style={styles.buttonText}>✅ YES - IMPROVING</Text>
                      <Text style={styles.buttonSubtext}>→ Skip to Stabilization (Step 21)</Text>
                    </View>
                  </TouchableOpacity>
                  
                  <TouchableOpacity onPress={handleNotImproved} style={[styles.actionButton, styles.concernButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#ef4444'}]}>
                      <MaterialCommunityIcons name="trending-down" size={24} color="white" />
                      <Text style={styles.buttonText}>❌ NO - NOT IMPROVING</Text>
                      <Text style={styles.buttonSubtext}>→ Prepare for Compressions</Text>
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
  checklistCard: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  checklistTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e40af', marginBottom: 15 },
  decisionCard: { backgroundColor: '#fefbf3', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  decisionTitle: { fontSize: 16, fontWeight: 'bold', color: '#92400e', marginBottom: 15 },
  outcomeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  outcomeText: { fontSize: 14, color: '#78350f', marginLeft: 8, flex: 1, fontWeight: '600' },
  pathwayCard: { backgroundColor: '#f0fdf4', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#22c55e' },
  pathwayTitle: { fontSize: 16, fontWeight: 'bold', color: '#166534', marginBottom: 15 },
  pathwayOption: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  pathwayText: { fontSize: 14, color: '#166534', marginLeft: 8, fontWeight: '600' },
  instructionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  instructionText: { fontSize: 14, color: '#374151', marginLeft: 12, flex: 1 },
  confirmationButtons: { marginVertical: 20, alignItems: 'center' },
  confirmationText: { color: '#374151', fontSize: 16, marginBottom: 20, textAlign: 'center', fontWeight: '600' },
  buttonColumn: { width: '100%', gap: 15 },
  actionButton: { borderRadius: 15, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  goodButton: { marginBottom: 10 },
  concernButton: {},
  buttonInner: { alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 20 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  buttonSubtext: { color: 'rgba(255,255,255,0.9)', fontSize: 12, fontStyle: 'italic' },
  timerCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  timerContainer: { alignItems: 'center' },
  timerText: { fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace', marginVertical: 5 },
  timerLabel: { color: 'rgba(245, 158, 11, 0.7)', fontSize: 12 },
});

export default Step17;
