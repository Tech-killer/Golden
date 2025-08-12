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

const Step24 = ({ onNavigateBack, onNextStep }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [epinephrineGiven, setEpinephrineGiven] = React.useState(false);
  const [volumeGiven, setVolumeGiven] = React.useState(false);
  const [actionLogged, setActionLogged] = React.useState(false);
  const [waitingForReassessment, setWaitingForReassessment] = React.useState(false);
  const [reassessmentTimer, setReassessmentTimer] = React.useState(120);
  const [timerActive, setTimerActive] = React.useState(false);

  const getTimerColor = (seconds) => {
    if (seconds <= 60) return '#22c55e';
    else if (seconds <= 120) return '#f59e0b';
    else if (seconds <= 180) return '#ef4444';
    else return '#dc2626';
  };

  const getReassessmentColor = (seconds) => {
    if (seconds > 90) return '#22c55e';
    else if (seconds > 60) return '#f59e0b';
    else if (seconds > 30) return '#ef4444';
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
    let timerInterval = null;
    if (timerActive && reassessmentTimer > 0) {
      timerInterval = setInterval(() => {
        setReassessmentTimer(prev => {
          if (prev <= 1) {
            setTimerActive(false);
            speakReassessmentPrompt();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerInterval);
  }, [timerActive, reassessmentTimer]);

  useEffect(() => {
    setTimeout(() => {
      handleStartStep();
    }, 500);
  }, []);

  const speakInstructions = () => {
    if (!speechEnabled) return;
    
    const instruction = "Step 24: Administer epinephrine and volume as needed. Give epinephrine 0.01 to 0.03 milligrams per kilogram. Consider volume expansion if blood loss suspected. Document all actions with timestamps.";
    setIsSpeaking(true);
    
    Speech.speak(instruction, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false)
    });
  };

  const speakReassessmentPrompt = () => {
    if (!speechEnabled) return;
    
    const instruction = "Two minutes elapsed since epinephrine administration. Reassess heart rate and breathing now. Continue compressions until reassessment complete.";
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

  const handleEpinephrineGiven = () => {
    setEpinephrineGiven(true);
    if (!timerActive && !waitingForReassessment) {
      setReassessmentTimer(120);
      setTimerActive(true);
      setWaitingForReassessment(true);
    }
    stopSpeech();
  };

  const handleVolumeGiven = () => {
    setVolumeGiven(true);
    stopSpeech();
  };

  const handleActionLogged = () => {
    setActionLogged(true);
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
    setTimerActive(false);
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

  const formatReassessmentTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStepStatus = () => {
    if (stepCompleted) return '#22c55e';
    if (isActive) return '#dc2626';
    return '#6b7280';
  };

  const getStatusText = () => {
    if (stepCompleted) return 'MEDICATIONS ADMINISTERED';
    if (waitingForReassessment && reassessmentTimer === 0) return 'READY FOR REASSESSMENT';
    if (waitingForReassessment) return 'MONITORING POST-EPINEPHRINE...';
    if (epinephrineGiven) return 'EPINEPHRINE GIVEN - DOCUMENTING';
    if (isActive) return 'ADMINISTERING MEDICATIONS...';
    return 'READY TO START';
  };

  const canProceed = epinephrineGiven && actionLogged && reassessmentTimer === 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#dc2626" />
      
      <View style={[styles.header, { backgroundColor: '#dc2626' }]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 24 - EPINEPHRINE</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "needle"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Epinephrine Administration</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          {waitingForReassessment && reassessmentTimer > 0 && (
            <View style={styles.timerDisplayCard}>
              <View style={styles.bigTimerContainer}>
                <Text style={[styles.bigTimerText, { color: getReassessmentColor(reassessmentTimer) }]}>
                  {formatReassessmentTime(reassessmentTimer)}
                </Text>
                <Text style={styles.bigTimerLabel}>UNTIL REASSESSMENT</Text>
                <Text style={styles.timerSubtext}>Continue compressions + ventilation</Text>
              </View>
            </View>
          )}

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepBadge, { backgroundColor: '#dc2626' }]}>
                <Text style={styles.stepNumber}>24</Text>
              </View>
              <Text style={styles.stepTitle}>Medication Administration</Text>
            </View>

            <View style={styles.criticalCard}>
              <Text style={styles.criticalTitle}>🚨 CRITICAL MEDICATION</Text>
              <Text style={styles.criticalText}>
                Persistent bradycardia ({'<'}60 bpm) requires immediate epinephrine administration
              </Text>
            </View>

            <View style={styles.medicationCard}>
              <Text style={styles.medicationTitle}>💉 Epinephrine Administration</Text>
              
              <View style={styles.dosageCard}>
                <Text style={styles.dosageTitle}>📋 Dosage Information</Text>
                <View style={styles.dosageRow}>
                  <MaterialCommunityIcons name="scale-balance" size={20} color="#dc2626" />
                  <Text style={styles.dosageText}>
                    <Text style={styles.bold}>Dose:</Text> 0.01-0.03 mg/kg IV/IO
                  </Text>
                </View>
                <View style={styles.dosageRow}>
                  <MaterialCommunityIcons name="flask" size={20} color="#dc2626" />
                  <Text style={styles.dosageText}>
                    <Text style={styles.bold}>Concentration:</Text> 1:10,000 (0.1 mg/mL)
                  </Text>
                </View>
                <View style={styles.dosageRow}>
                  <MaterialCommunityIcons name="speedometer" size={20} color="#dc2626" />
                  <Text style={styles.dosageText}>
                    <Text style={styles.bold}>Administration:</Text> Push rapidly, flush with saline
                  </Text>
                </View>
              </View>

              <TouchableOpacity 
                onPress={handleEpinephrineGiven} 
                style={[
                  styles.medicationButton, 
                  epinephrineGiven && styles.medicationButtonSelected
                ]}
              >
                <MaterialCommunityIcons 
                  name={epinephrineGiven ? "check-circle" : "circle-outline"} 
                  size={24} 
                  color={epinephrineGiven ? '#22c55e' : 'white'} 
                />
                <Text style={[styles.medicationButtonText, epinephrineGiven && { color: '#22c55e' }]}>
                  {epinephrineGiven ? 'Epinephrine Given ✓' : 'Mark Epinephrine Given'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.volumeCard}>
              <Text style={styles.volumeTitle}>🩸 Volume Expansion (if indicated)</Text>
              <View style={styles.volumeInfo}>
                <View style={styles.volumeRow}>
                  <MaterialCommunityIcons name="water" size={20} color="#3b82f6" />
                  <Text style={styles.volumeText}>
                    <Text style={styles.bold}>Indication:</Text> Suspected blood loss/hypovolemia
                  </Text>
                </View>
                <View style={styles.volumeRow}>
                  <MaterialCommunityIcons name="beaker" size={20} color="#3b82f6" />
                  <Text style={styles.volumeText}>
                    <Text style={styles.bold}>Fluid:</Text> Normal saline or O-negative blood
                  </Text>
                </View>
                <View style={styles.volumeRow}>
                  <MaterialCommunityIcons name="scale-balance" size={20} color="#3b82f6" />
                  <Text style={styles.volumeText}>
                    <Text style={styles.bold}>Dose:</Text> 10 mL/kg over 5-10 minutes
                  </Text>
                </View>
              </View>

              <TouchableOpacity 
                onPress={handleVolumeGiven} 
                style={[
                  styles.volumeButton, 
                  volumeGiven && styles.volumeButtonSelected
                ]}
              >
                <MaterialCommunityIcons 
                  name={volumeGiven ? "check-circle" : "circle-outline"} 
                  size={24} 
                  color={volumeGiven ? '#22c55e' : 'white'} 
                />
                <Text style={[styles.volumeButtonText, volumeGiven && { color: '#22c55e' }]}>
                  {volumeGiven ? 'Volume Given ✓' : 'Mark Volume Given (if indicated)'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.documentationCard}>
              <Text style={styles.documentationTitle}>📝 Documentation Required</Text>
              <View style={styles.docList}>
                <Text style={styles.docItem}>• Time of epinephrine administration</Text>
                <Text style={styles.docItem}>• Dose given (mg/kg)</Text>
                <Text style={styles.docItem}>• Route of administration</Text>
                <Text style={styles.docItem}>• Heart rate before/after</Text>
                <Text style={styles.docItem}>• Volume given (if applicable)</Text>
              </View>

              <TouchableOpacity 
                onPress={handleActionLogged} 
                style={[
                  styles.logButton, 
                  actionLogged && styles.logButtonSelected
                ]}
              >
                <MaterialCommunityIcons 
                  name={actionLogged ? "check-circle" : "circle-outline"} 
                  size={24} 
                  color={actionLogged ? '#22c55e' : 'white'} 
                />
                <Text style={[styles.logButtonText, actionLogged && { color: '#22c55e' }]}>
                  {actionLogged ? 'Actions Logged ✓' : 'Mark Actions Documented'}
                </Text>
              </TouchableOpacity>
            </View>

            {canProceed && (
              <View style={styles.proceedSection}>
                <Text style={styles.proceedText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Ready for reassessment - proceed to evaluate response"}
                </Text>
                <TouchableOpacity onPress={handleCompleteStep} style={styles.proceedButton}>
                  <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                    <MaterialCommunityIcons name="stethoscope" size={24} color="white" />
                    <Text style={styles.buttonText}>Proceed to Reassessment</Text>
                  </View>
                </TouchableOpacity>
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
  container: { flex: 1, backgroundColor: '#dc2626' },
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
  statusTitle: { fontSize: 18, fontWeight: 'bold', color: '#dc2626', marginBottom: 4 },
  statusText: { fontSize: 14, fontWeight: '600' },
  timerDisplayCard: { backgroundColor: 'white', borderRadius: 15, padding: 30, marginBottom: 20, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 8 },
  bigTimerContainer: { alignItems: 'center' },
  bigTimerText: { fontSize: 72, fontWeight: 'bold', fontFamily: 'monospace' },
  bigTimerLabel: { fontSize: 16, fontWeight: 'bold', color: '#6b7280', marginTop: 10 },
  timerSubtext: { fontSize: 14, fontWeight: 'bold', color: '#dc2626', marginTop: 5 },
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#dc2626' },
  criticalCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#dc2626' },
  criticalTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 10 },
  criticalText: { fontSize: 14, color: '#991b1b', lineHeight: 20 },
  medicationCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#dc2626' },
  medicationTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 15 },
  dosageCard: { backgroundColor: 'white', borderRadius: 8, padding: 12, marginBottom: 15 },
  dosageTitle: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 10 },
  dosageRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  dosageText: { fontSize: 13, color: '#374151', marginLeft: 8, flex: 1 },
  bold: { fontWeight: 'bold' },
  medicationButton: { backgroundColor: '#dc2626', borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  medicationButtonSelected: { backgroundColor: '#f0fdf4', borderWidth: 2, borderColor: '#22c55e' },
  medicationButtonText: { color: 'white', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
  volumeCard: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  volumeTitle: { fontSize: 16, fontWeight: 'bold', color: '#1d4ed8', marginBottom: 15 },
  volumeInfo: { marginBottom: 15 },
  volumeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  volumeText: { fontSize: 13, color: '#374151', marginLeft: 8, flex: 1 },
  volumeButton: { backgroundColor: '#3b82f6', borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  volumeButtonSelected: { backgroundColor: '#f0fdf4', borderWidth: 2, borderColor: '#22c55e' },
  volumeButtonText: { color: 'white', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
  documentationCard: { backgroundColor: '#f8fafc', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  documentationTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 15 },
  docList: { marginBottom: 15 },
  docItem: { fontSize: 13, color: '#6b7280', marginBottom: 5 },
  logButton: { backgroundColor: '#6b7280', borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  logButtonSelected: { backgroundColor: '#f0fdf4', borderWidth: 2, borderColor: '#22c55e' },
  logButtonText: { color: 'white', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
  proceedSection: { marginVertical: 20, alignItems: 'center' },
  proceedText: { color: '#374151', fontSize: 16, marginBottom: 20, textAlign: 'center', fontWeight: '600' },
  proceedButton: { borderRadius: 15, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5, width: '100%' },
  buttonInner: { alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 20, flexDirection: 'row' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  activeTimerCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  timerContainer: { alignItems: 'center' },
  timerText: { fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace', marginVertical: 5 },
  timerLabel: { color: 'rgba(245, 158, 11, 0.7)', fontSize: 12 },
});

export default Step24;
