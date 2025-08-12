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

const Step13 = ({ onNavigateBack, onNextStep }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [timerStarted, setTimerStarted] = React.useState(false);
  const [thirtySecondTimer, setThirtySecondTimer] = React.useState(30);

  const getTimerColor = (seconds) => {
    if (seconds <= 60) return '#22c55e';
    else if (seconds <= 120) return '#f59e0b';
    else if (seconds <= 180) return '#ef4444';
    else return '#dc2626';
  };

  const getThirtySecondColor = (seconds) => {
    if (seconds > 20) return '#22c55e';
    else if (seconds > 10) return '#f59e0b';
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
    if (timerStarted && thirtySecondTimer > 0) {
      timerInterval = setInterval(() => {
        setThirtySecondTimer(prev => {
          if (prev <= 1) {
            setTimerStarted(false);
            handleCompleteStep();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerInterval);
  }, [timerStarted, thirtySecondTimer]);

  useEffect(() => {
    setTimeout(() => {
      handleStartStep();
    }, 500);
  }, []);

  const speakInstructions = () => {
    if (!speechEnabled) return;
    
    const instruction = "Step 13: Start 30-second timer. Watch chest rise and monitor heart rate during positive pressure ventilation. The timer will count down automatically.";
    setIsSpeaking(true);
    
    Speech.speak(instruction, {
      language: 'en-US',
      pitch: 1.0,
      rate: 0.8,
      onDone: () => {
        setIsSpeaking(false);
        setTimeout(() => startTimer(), 1000);
      },
      onStopped: () => setIsSpeaking(false)
    });
  };

  const startTimer = () => {
    setTimerStarted(true);
    setThirtySecondTimer(30);
  };

  const stopSpeech = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const handleStartStep = () => {
    setIsActive(true);
    setActiveTime(0);
    setTimeout(() => speakInstructions(), 1000);
  };

  const handleCompleteStep = () => {
    setStepCompleted(true);
    setIsActive(false);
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
    if (isActive) return '#f59e0b';
    return '#6b7280';
  };

  const getStatusText = () => {
    if (stepCompleted) return '30-SECOND TIMER COMPLETE';
    if (timerStarted) return 'TIMER RUNNING...';
    if (isActive) return 'STARTING TIMER...';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 13 - 30s TIMER</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "timer"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>30-Second Timer</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          {timerStarted && (
            <View style={styles.timerDisplayCard}>
              <View style={styles.bigTimerContainer}>
                <Text style={[styles.bigTimerText, { color: getThirtySecondColor(thirtySecondTimer) }]}>
                  {thirtySecondTimer}
                </Text>
                <Text style={styles.bigTimerLabel}>SECONDS REMAINING</Text>
              </View>
            </View>
          )}

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>13</Text>
              </View>
              <Text style={styles.stepTitle}>30-Second Assessment</Text>
            </View>

            <View style={styles.monitorCard}>
              <Text style={styles.monitorTitle}>👀 Monitor During Timer</Text>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="eye" size={24} color="#3b82f6" />
                <Text style={styles.instructionText}>Watch for visible chest rise with each breath</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="heart-pulse" size={24} color="#ef4444" />
                <Text style={styles.instructionText}>Monitor heart rate continuously</Text>
              </View>
              <View style={styles.instructionRow}>
                <MaterialCommunityIcons name="account-outline" size={24} color="#f59e0b" />
                <Text style={styles.instructionText}>Observe color and tone improvement</Text>
              </View>
            </View>

            <View style={styles.assessmentCard}>
              <Text style={styles.assessmentTitle}>📋 Assessment Checklist</Text>
              <View style={styles.checkRow}>
                <MaterialCommunityIcons name="checkbox-blank-outline" size={20} color="#6b7280" />
                <Text style={styles.checkText}>Chest rising with each ventilation</Text>
              </View>
              <View style={styles.checkRow}>
                <MaterialCommunityIcons name="checkbox-blank-outline" size={20} color="#6b7280" />
                <Text style={styles.checkText}>Heart rate response to PPV</Text>
              </View>
              <View style={styles.checkRow}>
                <MaterialCommunityIcons name="checkbox-blank-outline" size={20} color="#6b7280" />
                <Text style={styles.checkText}>Overall clinical improvement</Text>
              </View>
            </View>

            <View style={styles.nextStepCard}>
              <Text style={styles.nextStepTitle}>⏭️ After 30 Seconds</Text>
              <Text style={styles.nextStepText}>
                Proceed to heart rate assessment to determine if HR &gt; 100 bpm
              </Text>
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
  timerDisplayCard: { backgroundColor: 'white', borderRadius: 15, padding: 30, marginBottom: 20, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 8 },
  bigTimerContainer: { alignItems: 'center' },
  bigTimerText: { fontSize: 72, fontWeight: 'bold', fontFamily: 'monospace' },
  bigTimerLabel: { fontSize: 16, fontWeight: 'bold', color: '#6b7280', marginTop: 10 },
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#1e40af' },
  monitorCard: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  monitorTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e40af', marginBottom: 15 },
  assessmentCard: { backgroundColor: '#f9fafb', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  assessmentTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 15 },
  checkRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  checkText: { fontSize: 14, color: '#374151', marginLeft: 8, flex: 1 },
  nextStepCard: { backgroundColor: '#f0fdf4', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#22c55e' },
  nextStepTitle: { fontSize: 16, fontWeight: 'bold', color: '#166534', marginBottom: 10 },
  nextStepText: { fontSize: 14, color: '#166534', lineHeight: 20 },
  instructionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  instructionText: { fontSize: 14, color: '#374151', marginLeft: 12, flex: 1 },
  activeTimerCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  timerContainer: { alignItems: 'center' },
  timerText: { fontSize: 24, fontWeight: 'bold', fontFamily: 'monospace', marginVertical: 5 },
  timerLabel: { color: 'rgba(245, 158, 11, 0.7)', fontSize: 12 },
});

export default Step13;
