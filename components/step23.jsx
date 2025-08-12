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

const Step23 = ({ onNavigateBack, onNextStep }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [activeTime, setActiveTime] = React.useState(0);
  const [stepCompleted, setStepCompleted] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [speechEnabled, setSpeechEnabled] = React.useState(true);
  const [vascularAccess, setVascularAccess] = React.useState(null);
  const [epinephrineReady, setEpinephrineReady] = React.useState(false);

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
    
    const instruction = "Step 23: Heart rate remains less than 60 beats per minute. Obtain vascular access immediately. Umbilical vein is preferred route. Prepare epinephrine dose per local guidelines.";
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

  const handleVascularAccess = (type) => {
    setVascularAccess(type);
    stopSpeech();
  };

  const handleEpinephrineReady = () => {
    setEpinephrineReady(true);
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
    if (stepCompleted) return 'VASCULAR ACCESS ESTABLISHED';
    if (vascularAccess && epinephrineReady) return 'READY FOR EPINEPHRINE';
    if (vascularAccess) return 'ACCESS OBTAINED - PREPARING EPI';
    if (isActive) return 'OBTAINING VASCULAR ACCESS...';
    return 'READY TO START';
  };

  const canProceed = vascularAccess && epinephrineReady;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#f59e0b" />
      
      <View style={[styles.header, { backgroundColor: '#f59e0b' }]}>
        <TouchableOpacity onPress={onNavigateBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STEP 23 - VASCULAR ACCESS</Text>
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
                <Text style={styles.statusTitle}>Vascular Access & Epinephrine Prep</Text>
                <Text style={[styles.statusText, { color: getStepStatus() }]}>
                  {getStatusText()}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mainCard}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepBadge, { backgroundColor: '#f59e0b' }]}>
                <Text style={styles.stepNumber}>23</Text>
              </View>
              <Text style={styles.stepTitle}>Vascular Access</Text>
            </View>

            <View style={styles.urgentCard}>
              <Text style={styles.urgentTitle}>⚠️ URGENT ACTION REQUIRED</Text>
              <Text style={styles.urgentText}>
                HR remains {'<'}60 bpm after compressions - prepare for medication administration
              </Text>
            </View>

            <View style={styles.accessCard}>
              <Text style={styles.accessTitle}>🩸 Vascular Access Options</Text>
              <Text style={styles.accessSubtitle}>Select completed access route:</Text>
              
              <TouchableOpacity 
                onPress={() => handleVascularAccess('umbilical')} 
                style={[
                  styles.accessOption, 
                  vascularAccess === 'umbilical' && styles.selectedOption
                ]}
              >
                <View style={styles.optionContent}>
                  <MaterialCommunityIcons 
                    name={vascularAccess === 'umbilical' ? "check-circle" : "circle-outline"} 
                    size={24} 
                    color={vascularAccess === 'umbilical' ? '#22c55e' : '#6b7280'} 
                  />
                  <View style={styles.optionText}>
                    <Text style={styles.optionTitle}>Umbilical Vein (Preferred)</Text>
                    <Text style={styles.optionDescription}>
                      • Insert catheter 2-4cm until blood return{'\n'}
                      • Verify placement, secure catheter{'\n'}
                      • Most reliable central access in newborns
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => handleVascularAccess('peripheral')} 
                style={[
                  styles.accessOption, 
                  vascularAccess === 'peripheral' && styles.selectedOption
                ]}
              >
                <View style={styles.optionContent}>
                  <MaterialCommunityIcons 
                    name={vascularAccess === 'peripheral' ? "check-circle" : "circle-outline"} 
                    size={24} 
                    color={vascularAccess === 'peripheral' ? '#22c55e' : '#6b7280'} 
                  />
                  <View style={styles.optionText}>
                    <Text style={styles.optionTitle}>Peripheral IV</Text>
                    <Text style={styles.optionDescription}>
                      • Scalp, hand, or foot vein{'\n'}
                      • May require higher epinephrine dose{'\n'}
                      • Flush with saline after medication
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={() => handleVascularAccess('io')} 
                style={[
                  styles.accessOption, 
                  vascularAccess === 'io' && styles.selectedOption
                ]}
              >
                <View style={styles.optionContent}>
                  <MaterialCommunityIcons 
                    name={vascularAccess === 'io' ? "check-circle" : "circle-outline"} 
                    size={24} 
                    color={vascularAccess === 'io' ? '#22c55e' : '#6b7280'} 
                  />
                  <View style={styles.optionText}>
                    <Text style={styles.optionTitle}>Intraosseous (IO)</Text>
                    <Text style={styles.optionDescription}>
                      • Proximal tibia preferred site{'\n'}
                      • Alternative when IV access difficult{'\n'}
                      • Use standard IV epinephrine dose
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            </View>

            {vascularAccess && (
              <View style={styles.epiCard}>
                <Text style={styles.epiTitle}>💉 Epinephrine Preparation</Text>
                <View style={styles.dosageInfo}>
                  <View style={styles.dosageRow}>
                    <MaterialCommunityIcons name="scale-balance" size={20} color="#dc2626" />
                    <Text style={styles.dosageText}>
                      <Text style={styles.bold}>Dose:</Text> 0.01-0.03 mg/kg (per local guidelines)
                    </Text>
                  </View>
                  <View style={styles.dosageRow}>
                    <MaterialCommunityIcons name="flask" size={20} color="#dc2626" />
                    <Text style={styles.dosageText}>
                      <Text style={styles.bold}>Concentration:</Text> 1:10,000 (0.1 mg/mL)
                    </Text>
                  </View>
                  <View style={styles.dosageRow}>
                    <MaterialCommunityIcons name="clock" size={20} color="#dc2626" />
                    <Text style={styles.dosageText}>
                      <Text style={styles.bold}>Repeat:</Text> Every 3-5 minutes if needed
                    </Text>
                  </View>
                </View>

                <TouchableOpacity 
                  onPress={handleEpinephrineReady} 
                  style={[
                    styles.epiButton, 
                    epinephrineReady && styles.epiButtonSelected
                  ]}
                >
                  <MaterialCommunityIcons 
                    name={epinephrineReady ? "check-circle" : "circle-outline"} 
                    size={24} 
                    color={epinephrineReady ? '#22c55e' : 'white'} 
                  />
                  <Text style={[styles.epiButtonText, epinephrineReady && { color: '#22c55e' }]}>
                    {epinephrineReady ? 'Epinephrine Ready ✓' : 'Mark Epinephrine Ready'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {canProceed && (
              <View style={styles.proceedSection}>
                <Text style={styles.proceedText}>
                  {isSpeaking ? "🔊 Reading instructions..." : "Vascular access established and epinephrine prepared"}
                </Text>
                <TouchableOpacity onPress={handleCompleteStep} style={styles.proceedButton}>
                  <View style={[styles.buttonInner, {backgroundColor: '#22c55e'}]}>
                    <MaterialCommunityIcons name="arrow-right-circle" size={24} color="white" />
                    <Text style={styles.buttonText}>Continue to Epinephrine Administration</Text>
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
  urgentCard: { backgroundColor: '#fef3c7', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  urgentTitle: { fontSize: 16, fontWeight: 'bold', color: '#d97706', marginBottom: 10 },
  urgentText: { fontSize: 14, color: '#92400e', lineHeight: 20 },
  accessCard: { backgroundColor: '#f8fafc', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#6b7280' },
  accessTitle: { fontSize: 16, fontWeight: 'bold', color: '#374151', marginBottom: 10 },
  accessSubtitle: { fontSize: 14, color: '#6b7280', marginBottom: 15 },
  accessOption: { backgroundColor: 'white', borderRadius: 10, padding: 15, marginBottom: 10, borderWidth: 2, borderColor: '#e5e7eb' },
  selectedOption: { borderColor: '#22c55e', backgroundColor: '#f0fdf4' },
  optionContent: { flexDirection: 'row', alignItems: 'flex-start' },
  optionText: { flex: 1, marginLeft: 12 },
  optionTitle: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 5 },
  optionDescription: { fontSize: 12, color: '#6b7280', lineHeight: 16 },
  epiCard: { backgroundColor: '#fef2f2', borderRadius: 10, padding: 15, marginVertical: 15, borderLeftWidth: 4, borderLeftColor: '#dc2626' },
  epiTitle: { fontSize: 16, fontWeight: 'bold', color: '#dc2626', marginBottom: 15 },
  dosageInfo: { marginBottom: 15 },
  dosageRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  dosageText: { fontSize: 13, color: '#374151', marginLeft: 8, flex: 1 },
  bold: { fontWeight: 'bold' },
  epiButton: { backgroundColor: '#dc2626', borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  epiButtonSelected: { backgroundColor: '#f0fdf4', borderWidth: 2, borderColor: '#22c55e' },
  epiButtonText: { color: 'white', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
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

export default Step23;
