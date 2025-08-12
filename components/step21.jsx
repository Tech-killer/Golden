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

const Step21 = ({ onNavigateBack, onCompleteProtocol }) => {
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
    
    const instruction = "Step 21: Final stabilization. The baby is now stable with adequate breathing and heart rate. Log actions, monitor vital signs, and ensure ongoing care. Have you completed stabilization and documentation?";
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
      if (onCompleteProtocol) onCompleteProtocol();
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
    if (stepCompleted) return 'PROTOCOL COMPLETE';
    if (isActive) return 'STABILIZING...';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      <View style={[styles.header, { backgroundColor: '#22c55e' }]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 21 - STABILIZATION</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.successCard}>
            <View style={styles.successHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: '#22c55e' }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "trophy" : "heart-pulse"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.successTitle}>🎉 BABY STABILIZED</Text>
                <Text style={[styles.statusText, { color: '#22c55e' }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepBadge, { backgroundColor: '#22c55e' }]}>
                <Text style={styles.stepNumber}>21</Text>
              </View>
              <Text style={styles.stepTitle}>Final Stabilization</Text>
            </View>

            <View style={styles.congratsCard}>
              <Text style={styles.congratsTitle}>🏆 Successful Resuscitation!</Text>
              <Text style={styles.congratsText}>
                The neonatal resuscitation protocol has been completed successfully. The baby now has:
              </Text>
              <View style={styles.achievementRow}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                <Text style={styles.achievementText}>Adequate spontaneous breathing</Text>
              </View>
              <View style={styles.achievementRow}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                <Text style={styles.achievementText}>Heart rate above 100 bpm</Text>
              </View>
              <View style={styles.achievementRow}>
                <MaterialCommunityIcons name="check-circle" size={20} color="#22c55e" />
                <Text style={styles.achievementText}>Good color and tone</Text>
              </View>
            </View>

            <View style={styles.stabilizationCard}>
              <Text style={styles.stabilizationTitle}>📋 Final Stabilization Tasks</Text>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="clipboard-text" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Document all actions and timestamps</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="monitor-heart" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Continue monitoring vital signs</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="thermometer" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Maintain normal body temperature</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="hospital" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Prepare for ongoing neonatal care</Text>
              </View>
            </View>

            <View style={styles.nextStepsCard}>
              <Text style={styles.nextStepsTitle}>⏭️ Ongoing Care</Text>
              <View style={styles.careRow}>
                <MaterialCommunityIcons name="eye" size={20} color="#f59e0b" />
                <Text style={styles.careText}>• Continue respiratory monitoring</Text>
              </View>
              <View style={styles.careRow}>
                <MaterialCommunityIcons name="baby-face" size={20} color="#f59e0b" />
                <Text style={styles.careText}>• Assess need for additional support</Text>
              </View>
              <View style={styles.careRow}>
                <MaterialCommunityIcons name="account-group" size={20} color="#f59e0b" />
                <Text style={styles.careText}>• Facilitate parent-infant bonding</Text>
              </View>
            </View>

            {awaitingConfirmation && (
              <View style={styles.confirmationButtons}>
                <Text style={styles.confirmationText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Have you completed stabilization and documentation?"}
                </Text>
                <View style={styles.buttonRow}>
                  <TouchableOpacity onPress={handleConfirmYes} style={[styles.actionButton, styles.yesButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                      <MaterialCommunityIcons name="check" size={24} color="white" />
                      <Text style={styles.buttonText}>✅ COMPLETE</Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleConfirmNo} style={[styles.actionButton, styles.noButton]}>
                    <View style={[styles.buttonInner, {backgroundColor: '#f59e0b'}]}>
                      <MaterialCommunityIcons name="refresh" size={24} color="white" />
                      <Text style={styles.buttonText}>🔄 CONTINUE</Text>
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
                <Text style={styles.timerLabel}>Stabilization Time</Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#22c55e' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20 },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  placeholder: { width: 40 },
  scrollContainer: { flexGrow: 1, paddingBottom: 100 },
  content: { flex: 1, padding: 20 },
  successCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 8 },
  successHeader: { flexDirection: 'row', alignItems: 'center' },
  statusIndicator: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  statusInfo: { flex: 1 },
  successTitle: { fontSize: 20, fontWeight: 'bold', color: '#22c55e', marginBottom: 4 },
  statusText: { fontSize: 14, fontWeight: '600' },
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#22c55e' },
  congratsCard: { backgroundColor: '#f0fdf4', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#22c55e' },
  congratsTitle: { fontSize: 18, fontWeight: 'bold', color: '#166534', marginBottom: 10 },
  congratsText: { fontSize: 14, color: '#166534', marginBottom: 15, lineHeight: 20 },
  achievementRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  achievementText: { fontSize: 14, color: '#166534', marginLeft: 8, fontWeight: '600' },
  stabilizationCard: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  stabilizationTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e40af', marginBottom: 15 },
  nextStepsCard: { backgroundColor: '#fefbf3', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  nextStepsTitle: { fontSize: 16, fontWeight: 'bold', color: '#92400e', marginBottom: 15 },
  careRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  careText: { fontSize: 14, color: '#78350f', marginLeft: 8, flex: 1 },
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

export default Step21;
