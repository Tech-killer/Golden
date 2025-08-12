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

const Step16 = ({ onNavigateBack, onNextStep }) => {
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
    
    const instruction = "Step 16: If heart rate 60 to 100, optimize PPV using MR-SOPA. M-Mask adjustment, R-Reposition head, S-Suction, O-Open mouth, P-Pressure increase, A-Alternative airway. Check each step systematically. Have you completed MR-SOPA optimization?";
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
    if (stepCompleted) return 'MR-SOPA COMPLETE';
    if (isActive) return 'OPTIMIZING PPV...';
    return 'READY TO START';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 16 - MR-SOPA</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.statusCard}>
            <View style={styles.statusHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStepStatus() }]}>
                <MaterialCommunityIcons 
                  name={stepCompleted ? "check-circle" : "wrench"} 
                  size={32} 
                  color="white" 
                />
              </View>
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>MR-SOPA Optimization</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNumber}>16</Text>
              </View>
              <Text style={styles.stepTitle}>Optimize PPV: MR-SOPA</Text>
            </View>

            <View style={styles.indicationCard}>
              <Text style={styles.indicationTitle}>🎯 When to Use MR-SOPA</Text>
              <Text style={styles.indicationText}>
                Heart rate 60-100 bpm after initial PPV - systematic approach to improve ventilation effectiveness
              </Text>
            </View>

            <View style={styles.mnemonicCard}>
              <Text style={styles.mnemonicTitle}>🔧 MR-SOPA Checklist</Text>
              
              <View style={styles.stepCard}>
                <View style={styles.stepIcon}>
                  <Text style={styles.stepLetter}>M</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepName}>MASK</Text>
                  <Text style={styles.stepDescription}>• Adjust mask position and seal</Text>
                  <Text style={styles.stepDescription}>• Ensure proper size and fit</Text>
                </View>
              </View>

              <View style={styles.stepCard}>
                <View style={styles.stepIcon}>
                  <Text style={styles.stepLetter}>R</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepName}>REPOSITION</Text>
                  <Text style={styles.stepDescription}>• Adjust head position (sniffing)</Text>
                  <Text style={styles.stepDescription}>• Optimize airway alignment</Text>
                </View>
              </View>

              <View style={styles.stepCard}>
                <View style={styles.stepIcon}>
                  <Text style={styles.stepLetter}>S</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepName}>SUCTION</Text>
                  <Text style={styles.stepDescription}>• Clear secretions if present</Text>
                  <Text style={styles.stepDescription}>• Ensure clear airway</Text>
                </View>
              </View>

              <View style={styles.stepCard}>
                <View style={styles.stepIcon}>
                  <Text style={styles.stepLetter}>O</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepName}>OPEN MOUTH</Text>
                  <Text style={styles.stepDescription}>• Slightly open mouth during PPV</Text>
                  <Text style={styles.stepDescription}>• Reduce airway resistance</Text>
                </View>
              </View>

              <View style={styles.stepCard}>
                <View style={styles.stepIcon}>
                  <Text style={styles.stepLetter}>P</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepName}>PRESSURE</Text>
                  <Text style={styles.stepDescription}>• Increase pressure gradually</Text>
                  <Text style={styles.stepDescription}>• Monitor chest rise response</Text>
                </View>
              </View>

              <View style={styles.stepCard}>
                <View style={styles.stepIcon}>
                  <Text style={styles.stepLetter}>A</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepName}>ALTERNATIVE AIRWAY</Text>
                  <Text style={styles.stepDescription}>• Consider endotracheal intubation</Text>
                  <Text style={styles.stepDescription}>• If available and trained</Text>
                </View>
              </View>
            </View>

            {awaitingConfirmation && (
              <View style={styles.confirmationButtons}>
                <Text style={styles.confirmationText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Have you completed MR-SOPA optimization?"}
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
                <Text style={styles.timerLabel}>Optimization Time</Text>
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
  indicationCard: { backgroundColor: '#fef3c7', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  indicationTitle: { fontSize: 16, fontWeight: 'bold', color: '#92400e', marginBottom: 10 },
  indicationText: { fontSize: 14, color: '#78350f', lineHeight: 20 },
  mnemonicCard: { backgroundColor: '#f8fafc', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  mnemonicTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 20 },
  stepCard: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 15, backgroundColor: 'white', borderRadius: 8, padding: 12 },
  stepIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  stepLetter: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  stepContent: { flex: 1 },
  stepName: { fontSize: 16, fontWeight: 'bold', color: '#1e40af', marginBottom: 4 },
  stepDescription: { fontSize: 12, color: '#6b7280', marginBottom: 2 },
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

export default Step16;
