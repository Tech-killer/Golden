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

const Step25 = ({ onNavigateBack, onSkipToStep21, onReturnToCompressions }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [hrAssessed, setHrAssessed] = React.useState(false);
  const [breathingAssessed, setBreathingAssessed] = React.useState(false);
  const [actionLogged, setActionLogged] = React.useState(false);
  const [awaitingDecision, setAwaitingDecision] = React.useState(false);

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
    
    const instruction = "Step 25: Post-epinephrine reassessment. Check heart rate and breathing status. Document findings and determine next course of action. Has the baby's condition improved?";
    setIsSpeaking(true);
    
    Speech.speak(instruction, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
      onDone: () => {
        setIsSpeaking(false);
        setTimeout(() => triggerAssessmentPrompt(), 1000);
      },
      onStopped: () => setIsSpeaking(false)
    });
  };

  const triggerAssessmentPrompt = () => {
    setAwaitingDecision(true);
  };

  const stopSpeech = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const handleHRAssessed = () => {
    setHrAssessed(true);
    stopSpeech();
  };

  const handleBreathingAssessed = () => {
    setBreathingAssessed(true);
    stopSpeech();
  };

  const handleActionLogged = () => {
    setActionLogged(true);
    stopSpeech();
  };

  const handleImprovement = () => {
    stopSpeech();
    setStepCompleted(true);
    setIsActive(false);
    setAwaitingDecision(false);
    
    // Baby improved - go to Step 21 for stabilization
    setTimeout(() => {
      if (onSkipToStep21) onSkipToStep21();
    }, 1500);
  };

  const handleNoImprovement = () => {
    stopSpeech();
    setStepCompleted(true);
    setIsActive(false);
    setAwaitingDecision(false);
    
    // Return to Step 22 for continued compressions and repeat cycle
    setTimeout(() => {
      if (onReturnToCompressions) onReturnToCompressions();
    }, 1500);
  };

  const handleStartStep = () => {
    setIsActive(true);
    setActiveTime(0);
    setTimeout(() => speakInstructions(), 1000);
  };

  const formatActiveTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getStepStatus = () => {
    if (stepCompleted) return '#22c55e';
    if (isActive) return '#3b82f6';
    return '#6b7280';
  };

  const getStatusText = () => {
    if (stepCompleted) return 'REASSESSMENT COMPLETE';
    if (awaitingDecision) return 'AWAITING CLINICAL DECISION...';
    if (hrAssessed && breathingAssessed && actionLogged) return 'READY FOR DECISION';
    if (isActive) return 'REASSESSING RESPONSE...';
    return 'READY TO START';
  };

  const canDecide = hrAssessed && breathingAssessed && actionLogged;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />
      
      <View style={[styles.header, { backgroundColor: '#3b82f6' }]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 25 - REASSESSMENT</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "stethoscope"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Post-Epinephrine Reassessment</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepBadge, { backgroundColor: '#3b82f6' }]}>
                <Text style={styles.stepNumber}>25</Text>
              </View>
              <Text style={styles.stepTitle}>Reassessment</Text>
            </View>

            <View style={styles.assessmentCard}>
              <Text style={styles.assessmentTitle}>🔍 Required Assessments</Text>
              <Text style={styles.assessmentSubtitle}>Complete all assessments before proceeding:</Text>
              
              <View style={styles.assessmentList}>
                <TouchableOpacity 
                  onPress={handleHRAssessed} 
                  style={[
                    styles.assessmentItem, 
                    hrAssessed && styles.assessmentItemCompleted
                  ]}
                >
                  <MaterialCommunityIcons 
                    name={hrAssessed ? "check-circle" : "circle-outline"} 
                    size={24} 
                    color={hrAssessed ? '#22c55e' : '#6b7280'} 
                  />
                  <View style={styles.assessmentContent}>
                    <Text style={styles.assessmentItemTitle}>Heart Rate Assessment</Text>
                    <Text style={styles.assessmentItemText}>
                      • Check for 6 seconds, multiply by 10{'\n'}
                      • Normal: {'>'}100 bpm{'\n'}
                      • Bradycardia: {'<'}100 bpm{'\n'}
                      • Critical: {'<'}60 bpm
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={handleBreathingAssessed} 
                  style={[
                    styles.assessmentItem, 
                    breathingAssessed && styles.assessmentItemCompleted
                  ]}
                >
                  <MaterialCommunityIcons 
                    name={breathingAssessed ? "check-circle" : "circle-outline"} 
                    size={24} 
                    color={breathingAssessed ? '#22c55e' : '#6b7280'} 
                  />
                  <View style={styles.assessmentContent}>
                    <Text style={styles.assessmentItemTitle}>Breathing Assessment</Text>
                    <Text style={styles.assessmentItemText}>
                      • Spontaneous breathing effort{'\n'}
                      • Chest rise and fall{'\n'}
                      • Color and tone improvement{'\n'}
                      • Oxygen saturation if available
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={handleActionLogged} 
                  style={[
                    styles.assessmentItem, 
                    actionLogged && styles.assessmentItemCompleted
                  ]}
                >
                  <MaterialCommunityIcons 
                    name={actionLogged ? "check-circle" : "circle-outline"} 
                    size={24} 
                    color={actionLogged ? '#22c55e' : '#6b7280'} 
                  />
                  <View style={styles.assessmentContent}>
                    <Text style={styles.assessmentItemTitle}>Documentation Complete</Text>
                    <Text style={styles.assessmentItemText}>
                      • Record current vital signs{'\n'}
                      • Note response to epinephrine{'\n'}
                      • Time of reassessment{'\n'}
                      • Plan for next intervention
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {canDecide && awaitingDecision && (
              <View style={styles.decisionCard}>
                <Text style={styles.decisionTitle}>🎯 Clinical Decision Point</Text>
                <Text style={styles.decisionText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Based on your assessment, has the baby's condition improved?"}
                </Text>
                
                <View style={styles.decisionButtons}>
                  <TouchableOpacity onPress={handleImprovement} style={[styles.actionButton, styles.goodButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                      <MaterialCommunityIcons name="heart" size={24} color="white" />
                      <Text style={styles.buttonText}>✅ IMPROVED</Text>
                      <Text style={styles.buttonSubtext}>HR {'>'}60, breathing better</Text>
                      <Text style={styles.buttonAction}>→ Go to Stabilization (Step 21)</Text>
                    </View>
                  </TouchableOpacity>
                  
                  <TouchableOpacity onPress={handleNoImprovement} style={[styles.actionButton, styles.continueButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#ef4444'}]}>
                      <MaterialCommunityIcons name="repeat" size={24} color="white" />
                      <Text style={styles.buttonText}>❌ NO IMPROVEMENT</Text>
                      <Text style={styles.buttonSubtext}>HR still {'<'}60, poor response</Text>
                      <Text style={styles.buttonAction}>→ Return to Compressions + Repeat Epi</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {!canDecide && (
              <View style={styles.pendingCard}>
                <MaterialCommunityIcons name="clipboard-check-outline" size={48} color="#6b7280" />
                <Text style={styles.pendingText}>
                  Complete all assessments above to proceed with clinical decision
                </Text>
              </View>
            )}
          </View>

          <View style={styles.guidelinesCard}>
            <Text style={styles.guidelinesTitle}>📋 Reassessment Guidelines</Text>
            <View style={styles.guidelinesList}>
              <Text style={styles.guidelinesItem}>• Reassess every 30-60 seconds during resuscitation</Text>
              <Text style={styles.guidelinesItem}>• Epinephrine may be repeated every 3-5 minutes</Text>
              <Text style={styles.guidelinesItem}>• Consider other causes if no response after 2-3 doses</Text>
              <Text style={styles.guidelinesItem}>• Document all interventions and responses</Text>
              <Text style={styles.guidelinesItem}>• Prepare for advanced support if needed</Text>
            </View>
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
  container: { flex: 1, backgroundColor: '#3b82f6' },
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
  statusTitle: { fontSize: 18, fontWeight: 'bold', color: '#3b82f6', marginBottom: 4 },
  statusText: { fontSize: 14, fontWeight: '600' },
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#3b82f6' },
  assessmentCard: { backgroundColor: '#f8fafc', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  assessmentTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 10 },
  assessmentSubtitle: { fontSize: 14, color: '#6b7280', marginBottom: 15 },
  assessmentList: { gap: 15 },
  assessmentItem: { backgroundColor: 'white', borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'flex-start', borderWidth: 2, borderColor: '#e5e7eb' },
  assessmentItemCompleted: { borderColor: '#22c55e', backgroundColor: '#f0fdf4' },
  assessmentContent: { flex: 1, marginLeft: 12 },
  assessmentItemTitle: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 5 },
  assessmentItemText: { fontSize: 12, color: '#6b7280', lineHeight: 16 },
  decisionCard: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 20, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  decisionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1d4ed8', marginBottom: 15, textAlign: 'center' },
  decisionText: { color: '#374151', fontSize: 16, marginBottom: 20, textAlign: 'center', fontWeight: '600' },
  decisionButtons: { gap: 15 },
  actionButton: { borderRadius: 15, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  goodButton: {},
  continueButton: {},
  buttonInner: { alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 20 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  buttonSubtext: { color: 'rgba(255,255,255,0.9)', fontSize: 12, fontStyle: 'italic', marginBottom: 5 },
  buttonAction: { color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: 'bold' },
  pendingCard: { backgroundColor: '#f9fafb', borderRadius: 10, padding: 30, alignItems: 'center', marginVertical: 15 },
  pendingText: { fontSize: 14, color: '#6b7280', textAlign: 'center', marginTop: 15, fontStyle: 'italic' },
  guidelinesCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  guidelinesTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 15 },
  guidelinesList: { gap: 8 },
  guidelinesItem: { fontSize: 13, color: '#6b7280', lineHeight: 18 },
  activeTimerCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  timerContainer: { alignItems: 'center' },
  timerText: { fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace', marginVertical: 5 },
  timerLabel: { color: 'rgba(245, 158, 11, 0.7)', fontSize: 12 },
});

export default Step25;
