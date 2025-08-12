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

const Step19 = ({ onNavigateBack, onNextStep }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [compressionStarted, setCompressionStarted] = React.useState(false);
  const [ventilationCoordinated, setVentilationCoordinated] = React.useState(false);
  const [compressionTimer, setCompressionTimer] = React.useState(0);
  const [cycleCount, setCycleCount] = React.useState(0);

  const getTimerColor = (seconds) => {
    if (seconds <= 60) return '#22c55e';
    else if (seconds <= 120) return '#f59e0b';
    else if (seconds <= 180) return '#ef4444';
    else return '#dc2626';
  };

  const getCompressionColor = (seconds) => {
    if (seconds <= 30) return '#22c55e';
    else if (seconds <= 45) return '#f59e0b';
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
    if (compressionStarted && compressionTimer >= 0) {
      timerInterval = setInterval(() => {
        setCompressionTimer(prev => {
          const newTime = prev + 1;
          // Each cycle is 2 seconds (3 compressions + 1 breath)
          if (newTime % 2 === 0) {
            setCycleCount(Math.floor(newTime / 2));
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(timerInterval);
  }, [compressionStarted]);

  useEffect(() => {
    setTimeout(() => {
      handleStartStep();
    }, 500);
  }, []);

  const speakInstructions = () => {
    if (!speechEnabled) return;
    
    const instruction = "Step 19: Begin chest compressions with ventilation using 3 to 1 ratio. 90 compressions plus 30 breaths per minute. Coordinate compressions and ventilation. Monitor technique and effectiveness.";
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

  const handleStartCompressions = () => {
    setCompressionStarted(true);
    setCompressionTimer(0);
    setCycleCount(0);
    stopSpeech();
  };

  const handleVentilationCoordinated = () => {
    setVentilationCoordinated(true);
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

  const formatCompressionTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStepStatus = () => {
    if (stepCompleted) return '#22c55e';
    if (compressionStarted) return '#ef4444';
    if (isActive) return '#f59e0b';
    return '#6b7280';
  };

  const getStatusText = () => {
    if (stepCompleted) return 'COMPRESSIONS INITIATED';
    if (compressionStarted && ventilationCoordinated) return 'COMPRESSIONS + VENTILATION ACTIVE';
    if (compressionStarted) return 'COMPRESSIONS STARTED - COORDINATE VENTILATION';
    if (isActive) return 'STARTING COMPRESSIONS...';
    return 'READY TO START';
  };

  const canProceed = compressionStarted && ventilationCoordinated && compressionTimer >= 30;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#ef4444" />
      
      <View style={[styles.header, { backgroundColor: '#ef4444' }]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 19 - CHEST COMPRESSIONS</Text>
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

          {compressionStarted && (
            <View style={styles.compressionDisplayCard}>
              <View style={styles.compressionContainer}>
                <Text style={[styles.compressionTimerText, { color: getCompressionColor(compressionTimer) }]}>
                  {formatCompressionTime(compressionTimer)}
                </Text>
                <Text style={styles.compressionLabel}>COMPRESSION TIME</Text>
                <Text style={styles.cycleText}>Cycles Completed: {cycleCount}</Text>
                <Text style={styles.ratioReminder}>3:1 RATIO - 90 COMP + 30 BREATHS/MIN</Text>
              </View>
            </View>
          )}

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepBadge, { backgroundColor: '#ef4444' }]}>
                <Text style={styles.stepNumber}>19</Text>
              </View>
              <Text style={styles.stepTitle}>Begin Compressions</Text>
            </View>

            <View style={styles.techniqueCard}>
              <Text style={styles.techniqueTitle}>👐 Compression Technique</Text>
              <View style={styles.techniqueList}>
                <View style={styles.techniqueItem}>
                  <MaterialCommunityIcons name="hand-back-left" size={20} color="#ef4444" />
                  <Text style={styles.techniqueText}>
                    <Text style={styles.bold}>Two-thumb encircling:</Text> Thumbs on lower sternum, fingers around chest
                  </Text>
                </View>
                <View style={styles.techniqueItem}>
                  <MaterialCommunityIcons name="arrow-down" size={20} color="#ef4444" />
                  <Text style={styles.techniqueText}>
                    <Text style={styles.bold}>Depth:</Text> Compress 1/3 of anterior-posterior diameter
                  </Text>
                </View>
                <View style={styles.techniqueItem}>
                  <MaterialCommunityIcons name="speedometer" size={20} color="#ef4444" />
                  <Text style={styles.techniqueText}>
                    <Text style={styles.bold}>Rate:</Text> 90 compressions per minute when ventilating
                  </Text>
                </View>
                <View style={styles.techniqueItem}>
                  <MaterialCommunityIcons name="replay" size={20} color="#ef4444" />
                  <Text style={styles.techniqueText}>
                    <Text style={styles.bold}>Release:</Text> Allow complete chest recoil between compressions
                  </Text>
                </View>
              </View>

              {!compressionStarted && (
                <TouchableOpacity onPress={handleStartCompressions} style={styles.startButton}>
                  <MaterialCommunityIcons name="play-circle" size={24} color="white" />
                  <Text style={styles.startButtonText}>Start Compressions Now</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.coordinationCard}>
              <Text style={styles.coordinationTitle}>🔄 Compression-Ventilation Coordination</Text>
              <View style={styles.coordinationDetails}>
                <View style={styles.coordinationStep}>
                  <Text style={styles.stepLabel}>1</Text>
                  <Text style={styles.stepText}>Give 3 compressions: "One-and-two-and-three-and..."</Text>
                </View>
                <View style={styles.coordinationStep}>
                  <Text style={styles.stepLabel}>2</Text>
                  <Text style={styles.stepText}>Pause for 1 ventilation: "Breathe..."</Text>
                </View>
                <View style={styles.coordinationStep}>
                  <Text style={styles.stepLabel}>3</Text>
                  <Text style={styles.stepText}>Resume compressions immediately after breath</Text>
                </View>
                <View style={styles.coordinationStep}>
                  <Text style={styles.stepLabel}>4</Text>
                  <Text style={styles.stepText}>Repeat cycle - 30 cycles per minute</Text>
                </View>
              </View>

              {compressionStarted && !ventilationCoordinated && (
                <TouchableOpacity onPress={handleVentilationCoordinated} style={styles.coordinationButton}>
                  <MaterialCommunityIcons name="check-circle" size={24} color="white" />
                  <Text style={styles.coordinationButtonText}>Ventilation Coordinated</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.monitoringCard}>
              <Text style={styles.monitoringTitle}>📊 Monitor Effectiveness</Text>
              <View style={styles.monitoringList}>
                <Text style={styles.monitoringItem}>• Adequate chest compression depth</Text>
                <Text style={styles.monitoringItem}>• Complete chest recoil</Text>
                <Text style={styles.monitoringItem}>• Coordinated ventilation timing</Text>
                <Text style={styles.monitoringItem}>• Team communication clear</Text>
                <Text style={styles.monitoringItem}>• Heart rate response</Text>
              </View>
            </View>

            {canProceed && (
              <View style={styles.proceedSection}>
                <Text style={styles.proceedText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Compressions established - proceed to oxygen optimization"}
                </Text>
                <TouchableOpacity onPress={handleCompleteStep} style={styles.proceedButton}>
                  <View style={[styles.buttonInner, {backgroundColor: '#f59e0b'}]}>
                    <MaterialCommunityIcons name="oxygen-tank" size={24} color="white" />
                    <Text style={styles.buttonText}>Increase Oxygen Concentration</Text>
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
  compressionDisplayCard: { backgroundColor: 'white', borderRadius: 15, padding: 30, marginBottom: 20, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 8 },
  compressionContainer: { alignItems: 'center' },
  compressionTimerText: { fontSize: 56, fontWeight: 'bold', fontFamily: 'monospace' },
  compressionLabel: { fontSize: 16, fontWeight: 'bold', color: '#6b7280', marginTop: 10 },
  cycleText: { fontSize: 14, fontWeight: 'bold', color: '#ef4444', marginTop: 5 },
  ratioReminder: { fontSize: 12, fontWeight: 'bold', color: '#6b7280', marginTop: 5 },
  mainCard: { backgroundColor: 'white', borderRadius: 15, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  stepBadge: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  stepNumber: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', color: '#ef4444' },
  techniqueCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#ef4444' },
  techniqueTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 15 },
  techniqueList: { gap: 12 },
  techniqueItem: { flexDirection: 'row', alignItems: 'flex-start' },
  techniqueText: { fontSize: 13, color: '#374151', marginLeft: 8, flex: 1, lineHeight: 18 },
  bold: { fontWeight: 'bold' },
  startButton: { backgroundColor: '#ef4444', borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 15 },
  startButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  coordinationCard: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  coordinationTitle: { fontSize: 16, fontWeight: 'bold', color: '#1d4ed8', marginBottom: 15 },
  coordinationDetails: { gap: 10 },
  coordinationStep: { flexDirection: 'row', alignItems: 'flex-start' },
  stepLabel: { backgroundColor: '#3b82f6', color: 'white', width: 24, height: 24, borderRadius: 12, textAlign: 'center', lineHeight: 24, fontSize: 12, fontWeight: 'bold', marginRight: 10 },
  stepText: { fontSize: 13, color: '#374151', flex: 1, lineHeight: 18 },
  coordinationButton: { backgroundColor: '#3b82f6', borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 15 },
  coordinationButtonText: { color: 'white', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
  monitoringCard: { backgroundColor: '#f8fafc', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  monitoringTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 15 },
  monitoringList: { gap: 8 },
  monitoringItem: { fontSize: 13, color: '#6b7280', lineHeight: 18 },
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

export default Step19;
