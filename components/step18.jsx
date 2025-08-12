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

const Step18 = ({ onNavigateBack, onNextStep }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [preparationComplete, setPreparationComplete] = React.useState(false);
  const [teamNotified, setTeamNotified] = React.useState(false);
  const [equipmentReady, setEquipmentReady] = React.useState(false);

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
    
    const instruction = "Step 18: Heart rate less than 60 beats per minute despite effective positive pressure ventilation. Prepare to start chest compressions immediately. Alert team members and prepare compression equipment.";
    setIsSpeaking(true);
    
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

  const handleTeamNotified = () => {
    setTeamNotified(true);
    stopSpeech();
  };

  const handleEquipmentReady = () => {
    setEquipmentReady(true);
    stopSpeech();
  };

  const handlePreparationComplete = () => {
    setPreparationComplete(true);
    stopSpeech();
  };

  const handleStartStep = () => {
    setIsActive(true);
    setActiveTime(0);
    setTimeout(() => speakInstructions(), 1000);
  };

  const handleCompleteStep = () => {
    setStepCompleted(true);
    setIsActive(false);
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
    if (stepCompleted) return 'READY FOR COMPRESSIONS';
    if (preparationComplete) return 'PREPARATION COMPLETE';
    if (teamNotified && equipmentReady) return 'FINALIZING SETUP...';
    if (isActive) return 'PREPARING FOR COMPRESSIONS...';
    return 'READY TO START';
  };

  const canProceed = teamNotified && equipmentReady && preparationComplete;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#ef4444" />
      
      <View style={[styles.header, { backgroundColor: '#ef4444' }]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 18 - PREPARE COMPRESSIONS</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "alert-circle"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Compression Preparation</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepBadge, { backgroundColor: '#ef4444' }]}>
                <Text style={styles.stepNumber}>18</Text>
              </View>
              <Text style={styles.stepTitle}>Prepare Compressions</Text>
            </View>

            <View style={styles.criticalCard}>
              <Text style={styles.criticalTitle}>🚨 CRITICAL INDICATION</Text>
              <Text style={styles.criticalText}>
                HR {'<'}60 bpm despite effective PPV - chest compressions required immediately
              </Text>
            </View>

            <View style={styles.preparationCard}>
              <Text style={styles.preparationTitle}>📋 Preparation Checklist</Text>
              <Text style={styles.preparationSubtitle}>Complete all items before starting compressions:</Text>
              
              <TouchableOpacity 
                onPress={handleTeamNotified} 
                style={[
                  styles.checklistItem, 
                  teamNotified && styles.checklistItemCompleted
                ]}
              >
                <MaterialCommunityIcons 
                  name={teamNotified ? "check-circle" : "circle-outline"} 
                  size={24} 
                  color={teamNotified ? '#22c55e' : '#6b7280'} 
                />
                <View style={styles.checklistContent}>
                  <Text style={styles.checklistTitle}>Alert Team Members</Text>
                  <Text style={styles.checklistText}>
                    • Call for additional help if needed{'\n'}
                    • Assign roles: compressor, ventilator, timer{'\n'}
                    • Ensure clear communication
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={handleEquipmentReady} 
                style={[
                  styles.checklistItem, 
                  equipmentReady && styles.checklistItemCompleted
                ]}
              >
                <MaterialCommunityIcons 
                  name={equipmentReady ? "check-circle" : "circle-outline"} 
                  size={24} 
                  color={equipmentReady ? '#22c55e' : '#6b7280'} 
                />
                <View style={styles.checklistContent}>
                  <Text style={styles.checklistTitle}>Equipment Verification</Text>
                  <Text style={styles.checklistText}>
                    • Confirm bag-mask ventilation ready{'\n'}
                    • Prepare cardiac monitor if available{'\n'}
                    • Position compression surface (firm){'\n'}
                    • Have timer/stopwatch ready
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={handlePreparationComplete} 
                style={[
                  styles.checklistItem, 
                  preparationComplete && styles.checklistItemCompleted
                ]}
              >
                <MaterialCommunityIcons 
                  name={preparationComplete ? "check-circle" : "circle-outline"} 
                  size={24} 
                  color={preparationComplete ? '#22c55e' : '#6b7280'} 
                />
                <View style={styles.checklistContent}>
                  <Text style={styles.checklistTitle}>Final Positioning</Text>
                  <Text style={styles.checklistText}>
                    • Position baby supine on firm surface{'\n'}
                    • Ensure proper head/neck alignment{'\n'}
                    • Compressor in optimal position{'\n'}
                    • Clear workspace around baby
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.ratioCard}>
              <Text style={styles.ratioTitle}>📊 Compression Protocol</Text>
              <View style={styles.ratioDetails}>
                <View style={styles.ratioRow}>
                  <MaterialCommunityIcons name="heart-pulse" size={20} color="#ef4444" />
                  <Text style={styles.ratioText}>
                    <Text style={styles.bold}>Ratio:</Text> 3 compressions : 1 breath
                  </Text>
                </View>
                <View style={styles.ratioRow}>
                  <MaterialCommunityIcons name="speedometer" size={20} color="#ef4444" />
                  <Text style={styles.ratioText}>
                    <Text style={styles.bold}>Rate:</Text> 90 compressions + 30 breaths/minute
                  </Text>
                </View>
                <View style={styles.ratioRow}>
                  <MaterialCommunityIcons name="ruler" size={20} color="#ef4444" />
                  <Text style={styles.ratioText}>
                    <Text style={styles.bold}>Depth:</Text> 1/3 anterior-posterior diameter
                  </Text>
                </View>
                <View style={styles.ratioRow}>
                  <MaterialCommunityIcons name="hand-back-left" size={20} color="#ef4444" />
                  <Text style={styles.ratioText}>
                    <Text style={styles.bold}>Technique:</Text> Two-thumb encircling method
                  </Text>
                </View>
              </View>
            </View>

            {canProceed && (
              <View style={styles.proceedSection}>
                <Text style={styles.proceedText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Team ready - proceed to chest compressions"}
                </Text>
                <TouchableOpacity onPress={handleCompleteStep} style={styles.proceedButton}>
                  <View style={[styles.buttonInner, {backgroundColor: '#ef4444'}]}>
                    <MaterialCommunityIcons name="heart-pulse" size={24} color="white" />
                    <Text style={styles.buttonText}>Begin Chest Compressions</Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}

            {!canProceed && (
              <View style={styles.pendingCard}>
                <MaterialCommunityIcons name="clipboard-check-outline" size={48} color="#6b7280" />
                <Text style={styles.pendingText}>
                  Complete all preparation items above before proceeding
                </Text>
              </View>
            )}
          </View>

          {isActive && (
            <View style={styles.activeTimerCard}>
              <View style={styles.timerContainer}>
                <Ionicons name="timer" size={24} color={getTimerColor(activeTime)} />
                <Text style={[styles.timerText, { color: getTimerColor(activeTime) }]}>{formatActiveTime(activeTime)}</Text>
                <Text style={styles.timerLabel}>Preparation Time</Text>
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
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#ef4444' },
  criticalCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#ef4444' },
  criticalTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 10 },
  criticalText: { fontSize: 14, color: '#991b1b', lineHeight: 20 },
  preparationCard: { backgroundColor: '#f8fafc', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  preparationTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 10 },
  preparationSubtitle: { fontSize: 14, color: '#6b7280', marginBottom: 15 },
  checklistItem: { backgroundColor: 'white', borderRadius: 10, padding: 15, marginBottom: 10, flexDirection: 'row', alignItems: 'flex-start', borderWidth: 2, borderColor: '#e5e7eb' },
  checklistItemCompleted: { borderColor: '#22c55e', backgroundColor: '#f0fdf4' },
  checklistContent: { flex: 1, marginLeft: 12 },
  checklistTitle: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 5 },
  checklistText: { fontSize: 12, color: '#6b7280', lineHeight: 16 },
  ratioCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#ef4444' },
  ratioTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 15 },
  ratioDetails: { gap: 10 },
  ratioRow: { flexDirection: 'row', alignItems: 'center' },
  ratioText: { fontSize: 13, color: '#374151', marginLeft: 8, flex: 1 },
  bold: { fontWeight: 'bold' },
  proceedSection: { marginVertical: 20, alignItems: 'center' },
  proceedText: { color: '#374151', fontSize: 16, marginBottom: 20, textAlign: 'center', fontWeight: '600' },
  proceedButton: { borderRadius: 15, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5, width: '100%' },
  buttonInner: { alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 20, flexDirection: 'row' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  pendingCard: { backgroundColor: '#f9fafb', borderRadius: 10, padding: 30, alignItems: 'center', marginVertical: 15 },
  pendingText: { fontSize: 14, color: '#6b7280', textAlign: 'center', marginTop: 15, fontStyle: 'italic' },
  activeTimerCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  timerContainer: { alignItems: 'center' },
  timerText: { fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace', marginVertical: 5 },
  timerLabel: { color: 'rgba(245, 158, 11, 0.7)', fontSize: 12 },
});

export default Step18;
