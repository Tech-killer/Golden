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

const Step20 = ({ onNavigateBack, onNextStep }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [oxygenIncreased, setOxygenIncreased] = React.useState(false);
  const [teamNotified, setTeamNotified] = React.useState(false);
  const [monitoringActive, setMonitoringActive] = React.useState(false);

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
    
    const instruction = "Step 20: Increase oxygen concentration to 100 percent per protocol. Notify team of escalation to chest compressions. Monitor heart rate response and prepare for potential medication administration.";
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

  const handleOxygenIncreased = () => {
    setOxygenIncreased(true);
    stopSpeech();
  };

  const handleTeamNotified = () => {
    setTeamNotified(true);
    stopSpeech();
  };

  const handleMonitoringActive = () => {
    setMonitoringActive(true);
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
    if (isActive) return '#f59e0b';
    return '#6b7280';
  };

  const getStatusText = () => {
    if (stepCompleted) return 'OXYGEN OPTIMIZATION COMPLETE';
    if (oxygenIncreased && teamNotified && monitoringActive) return 'READY FOR ASSESSMENT';
    if (isActive) return 'OPTIMIZING OXYGEN DELIVERY...';
    return 'READY TO START';
  };

  const canProceed = oxygenIncreased && teamNotified && monitoringActive;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#f59e0b" />
      
      <View style={[styles.header, { backgroundColor: '#f59e0b' }]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 20 - OXYGEN OPTIMIZATION</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "oxygen-tank"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>Oxygen Concentration Optimization</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepBadge, { backgroundColor: '#f59e0b' }]}>
                <Text style={styles.stepNumber}>20</Text>
              </View>
              <Text style={styles.stepTitle}>Increase Oxygen</Text>
            </View>

            <View style={styles.oxygenCard}>
              <Text style={styles.oxygenTitle}>🫁 Oxygen Protocol</Text>
              <View style={styles.oxygenDetails}>
                <View style={styles.oxygenInfo}>
                  <MaterialCommunityIcons name="information" size={20} color="#f59e0b" />
                  <Text style={styles.oxygenText}>
                    <Text style={styles.bold}>Current Status:</Text> Chest compressions initiated for HR {'<'}60
                  </Text>
                </View>
                <View style={styles.oxygenInfo}>
                  <MaterialCommunityIcons name="arrow-up-circle" size={20} color="#f59e0b" />
                  <Text style={styles.oxygenText}>
                    <Text style={styles.bold}>Action Required:</Text> Increase to 100% oxygen concentration
                  </Text>
                </View>
                <View style={styles.oxygenInfo}>
                  <MaterialCommunityIcons name="clock" size={20} color="#f59e0b" />
                  <Text style={styles.oxygenText}>
                    <Text style={styles.bold}>Timing:</Text> Implement immediately during compressions
                  </Text>
                </View>
              </View>

              <TouchableOpacity 
                onPress={handleOxygenIncreased} 
                style={[
                  styles.oxygenButton, 
                  oxygenIncreased && styles.oxygenButtonCompleted
                ]}
              >
                <MaterialCommunityIcons 
                  name={oxygenIncreased ? "check-circle" : "circle-outline"} 
                  size={24} 
                  color={oxygenIncreased ? '#22c55e' : 'white'} 
                />
                <Text style={[styles.oxygenButtonText, oxygenIncreased && { color: '#22c55e' }]}>
                  {oxygenIncreased ? 'Oxygen at 100% ✓' : 'Increase Oxygen to 100%'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.equipmentCard}>
              <Text style={styles.equipmentTitle}>⚙️ Equipment Adjustments</Text>
              <View style={styles.equipmentList}>
                <View style={styles.equipmentItem}>
                  <MaterialCommunityIcons name="gauge" size={18} color="#3b82f6" />
                  <Text style={styles.equipmentText}>Adjust oxygen flow meter to maximum</Text>
                </View>
                <View style={styles.equipmentItem}>
                  <MaterialCommunityIcons name="air-filter" size={18} color="#3b82f6" />
                  <Text style={styles.equipmentText}>Verify bag-mask oxygen reservoir attached</Text>
                </View>
                <View style={styles.equipmentItem}>
                  <MaterialCommunityIcons name="pipe" size={18} color="#3b82f6" />
                  <Text style={styles.equipmentText}>Check oxygen tubing connections</Text>
                </View>
                <View style={styles.equipmentItem}>
                  <MaterialCommunityIcons name="speedometer" size={18} color="#3b82f6" />
                  <Text style={styles.equipmentText}>Confirm adequate flow rate (5-10 L/min)</Text>
                </View>
              </View>
            </View>

            <View style={styles.communicationCard}>
              <Text style={styles.communicationTitle}>📞 Team Communication</Text>
              <View style={styles.communicationChecklist}>
                <TouchableOpacity 
                  onPress={handleTeamNotified} 
                  style={[
                    styles.communicationItem, 
                    teamNotified && styles.communicationItemCompleted
                  ]}
                >
                  <MaterialCommunityIcons 
                    name={teamNotified ? "check-circle" : "circle-outline"} 
                    size={20} 
                    color={teamNotified ? '#22c55e' : '#6b7280'} 
                  />
                  <View style={styles.communicationContent}>
                    <Text style={styles.communicationItemTitle}>Notify Team</Text>
                    <Text style={styles.communicationItemText}>
                      • Alert senior staff of compressions{'\n'}
                      • Request additional personnel if needed{'\n'}
                      • Prepare for potential medications
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.monitoringCard}>
              <Text style={styles.monitoringTitle}>📊 Monitoring & Assessment</Text>
              <View style={styles.monitoringChecklist}>
                <TouchableOpacity 
                  onPress={handleMonitoringActive} 
                  style={[
                    styles.monitoringItem, 
                    monitoringActive && styles.monitoringItemCompleted
                  ]}
                >
                  <MaterialCommunityIcons 
                    name={monitoringActive ? "check-circle" : "circle-outline"} 
                    size={20} 
                    color={monitoringActive ? '#22c55e' : '#6b7280'} 
                  />
                  <View style={styles.monitoringContent}>
                    <Text style={styles.monitoringItemTitle}>Active Monitoring</Text>
                    <Text style={styles.monitoringItemText}>
                      • Heart rate every 30-60 seconds{'\n'}
                      • Chest rise with ventilation{'\n'}
                      • Compression effectiveness{'\n'}
                      • Team coordination quality
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.nextStepsCard}>
              <Text style={styles.nextStepsTitle}>➡️ Next Steps</Text>
              <View style={styles.nextStepsList}>
                <Text style={styles.nextStepsItem}>• Continue compressions for 60 seconds</Text>
                <Text style={styles.nextStepsItem}>• Reassess heart rate</Text>
                <Text style={styles.nextStepsItem}>• If HR {'>'} 60: reduce support</Text>
                <Text style={styles.nextStepsItem}>• If HR ≤ 60: prepare vascular access</Text>
              </View>
            </View>

            {canProceed && (
              <View style={styles.proceedSection}>
                <Text style={styles.proceedText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Oxygen optimized - continue with compression protocol"}
                </Text>
                <TouchableOpacity onPress={handleCompleteStep} style={styles.proceedButton}>
                  <View style={[styles.buttonInner, {backgroundColor: '#ef4444'}]}>
                    <MaterialCommunityIcons name="heart-pulse" size={24} color="white" />
                    <Text style={styles.buttonText}>Continue Compression Protocol</Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}

            {!canProceed && (
              <View style={styles.pendingCard}>
                <MaterialCommunityIcons name="clipboard-check-outline" size={48} color="#6b7280" />
                <Text style={styles.pendingText}>
                  Complete all optimization steps above before proceeding
                </Text>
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
  container: { flex: 1, backgroundColor: '#f59e0b' },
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
  statusTitle: { fontSize: 18, fontWeight: 'bold', color: '#f59e0b', marginBottom: 4 },
  statusText: { fontSize: 14, fontWeight: '600' },
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#f59e0b' },
  oxygenCard: { backgroundColor: '#fefbf3', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  oxygenTitle: { fontSize: 16, fontWeight: 'bold', color: '#d97706', marginBottom: 15 },
  oxygenDetails: { gap: 12, marginBottom: 15 },
  oxygenInfo: { flexDirection: 'row', alignItems: 'flex-start' },
  oxygenText: { fontSize: 13, color: '#374151', marginLeft: 8, flex: 1, lineHeight: 18 },
  bold: { fontWeight: 'bold' },
  oxygenButton: { backgroundColor: '#f59e0b', borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  oxygenButtonCompleted: { backgroundColor: '#f0fdf4', borderWidth: 2, borderColor: '#22c55e' },
  oxygenButtonText: { color: 'white', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
  equipmentCard: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  equipmentTitle: { fontSize: 16, fontWeight: 'bold', color: '#1d4ed8', marginBottom: 15 },
  equipmentList: { gap: 10 },
  equipmentItem: { flexDirection: 'row', alignItems: 'center' },
  equipmentText: { fontSize: 13, color: '#374151', marginLeft: 8, flex: 1 },
  communicationCard: { backgroundColor: '#f0fdf4', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#22c55e' },
  communicationTitle: { fontSize: 16, fontWeight: 'bold', color: '#15803d', marginBottom: 15 },
  communicationChecklist: {},
  communicationItem: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'white', borderRadius: 8, padding: 12, borderWidth: 2, borderColor: '#e5e7eb' },
  communicationItemCompleted: { borderColor: '#22c55e', backgroundColor: '#f0fdf4' },
  communicationContent: { flex: 1, marginLeft: 8 },
  communicationItemTitle: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 5 },
  communicationItemText: { fontSize: 12, color: '#6b7280', lineHeight: 16 },
  monitoringCard: { backgroundColor: '#f8fafc', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  monitoringTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 15 },
  monitoringChecklist: {},
  monitoringItem: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'white', borderRadius: 8, padding: 12, borderWidth: 2, borderColor: '#e5e7eb' },
  monitoringItemCompleted: { borderColor: '#22c55e', backgroundColor: '#f0fdf4' },
  monitoringContent: { flex: 1, marginLeft: 8 },
  monitoringItemTitle: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 5 },
  monitoringItemText: { fontSize: 12, color: '#6b7280', lineHeight: 16 },
  nextStepsCard: { backgroundColor: '#fef3c7', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  nextStepsTitle: { fontSize: 16, fontWeight: 'bold', color: '#d97706', marginBottom: 15 },
  nextStepsList: { gap: 8 },
  nextStepsItem: { fontSize: 13, color: '#92400e', lineHeight: 18 },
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

export default Step20;
