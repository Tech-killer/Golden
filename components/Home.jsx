import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StatusBar, Dimensions, StyleSheet } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withRepeat, 
  withTiming,
  Easing,
  withSequence,
  withDelay
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const Home = ({ onStartProtocol }) => {
  const [isActive, setIsActive] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(new Date());
  
  // Animation values
  const pulse = useSharedValue(0);
  const buttonScale = useSharedValue(1);
  const headerAnimation = useSharedValue(0);
  const cardAnimation = useSharedValue(0);
  const floatingAnimation = useSharedValue(0);
  const statusGlow = useSharedValue(0);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Initial animations
  useEffect(() => {
    headerAnimation.value = withDelay(200, withSpring(1, { damping: 15 }));
    cardAnimation.value = withDelay(400, withSpring(1, { damping: 12 }));
    floatingAnimation.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      true
    );
  }, []);

  // Pulse animation for status indicator
  useEffect(() => {
    if (isActive) {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1000, easing: Easing.bezier(0.4, 0, 0.6, 1) }),
          withTiming(0, { duration: 1000, easing: Easing.bezier(0.4, 0, 0.6, 1) })
        ),
        -1,
        true
      );
      statusGlow.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 2000 }),
          withTiming(0.5, { duration: 2000 })
        ),
        -1,
        true
      );
    } else {
      pulse.value = 0;
      statusGlow.value = 0;
    }
  }, [isActive]);

  const handlePress = () => {
    buttonScale.value = withSequence(
      withSpring(0.95),
      withSpring(1)
    );
    setIsActive(!isActive);
    if (!isActive) {
      onStartProtocol();
    }
  };

  // Animated styles
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.3 }],
    opacity: 0.4 + pulse.value * 0.6
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }]
  }));

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerAnimation.value,
    transform: [{ translateY: (1 - headerAnimation.value) * -50 }]
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardAnimation.value,
    transform: [{ translateY: (1 - cardAnimation.value) * 30 }]
  }));

  const floatingStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatingAnimation.value * 10 }]
  }));

  const statusGlowStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + statusGlow.value * 0.7,
    transform: [{ scale: 1 + statusGlow.value * 0.1 }]
  }));

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: true, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1b3e" />
      
      {/* Gradient Background */}
      <View style={styles.backgroundGradient}>
        <View style={styles.backgroundOverlay} />
      </View>

      {/* Floating Background Elements */}
      <View style={styles.floatingContainer}>
        <Animated.View style={[floatingStyle, styles.floatingElement1]}>
          <Svg width={width * 0.6} height={width * 0.6}>
            <Defs>
              <LinearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                <Stop offset="100%" stopColor="rgba(147, 51, 234, 0.1)" />
              </LinearGradient>
            </Defs>
            <Circle
              cx={width * 0.3}
              cy={width * 0.3}
              r={width * 0.25}
              fill="url(#grad1)"
            />
          </Svg>
        </Animated.View>

        <Animated.View style={[floatingStyle, styles.floatingElement2]}>
          <Svg width={width * 0.5} height={width * 0.5}>
            <Circle
              cx={width * 0.25}
              cy={width * 0.25}
              r={width * 0.2}
              fill="rgba(99, 102, 241, 0.08)"
            />
          </Svg>
        </Animated.View>
      </View>

      {/* Top Status Bar */}
      <Animated.View style={[headerStyle, styles.topStatusBar]}>
        <View style={styles.statusRow}>
          <View style={styles.statusLeft}>
            <View style={styles.onlineIndicator} />
            <Text style={styles.onlineText}>System Online</Text>
          </View>
          <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
        </View>
        
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Emergency Protocol</Text>
          <View style={styles.connectionStatus}>
            <Ionicons name="wifi" size={16} color="rgba(255,255,255,0.7)" />
            <Text style={styles.connectionText}>Connected</Text>
          </View>
        </View>
      </Animated.View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        
        {/* Central Icon Card */}
        <Animated.View style={[cardStyle, styles.centralCard]}>
          <View style={styles.iconContainer}>
            {/* Outer glow ring */}
            {isActive && (
              <Animated.View style={[statusGlowStyle, styles.outerGlow]}>
                <Svg width={160} height={160}>
                  <Circle
                    cx={80}
                    cy={80}
                    r={70}
                    fill="none"
                    stroke="rgba(34, 197, 94, 0.3)"
                    strokeWidth="2"
                  />
                </Svg>
              </Animated.View>
            )}
            
            {/* Main icon container */}
            <View style={styles.mainIconContainer}>
              {isActive && (
                <Animated.View style={[pulseStyle, styles.pulseOverlay]}>
                  <View style={styles.pulseCircle} />
                </Animated.View>
              )}
              
              <MaterialCommunityIcons 
                name="baby-face-outline" 
                size={48} 
                color={isActive ? "#22c55e" : "#ffffff"} 
              />
            </View>
          </View>
          
          <Text style={styles.mainTitle}>
            Neonatal Resuscitation
          </Text>
          <Text style={styles.subtitle}>
            Emergency Response System
          </Text>
          
          {/* Status indicator */}
          <View style={styles.statusIndicator}>
            <View style={styles.statusDotContainer}>
              <View style={[styles.statusDot, {backgroundColor: isActive ? '#22c55e' : '#9ca3af'}]} />
              {isActive && (
                <Animated.View style={[pulseStyle, styles.statusPulse]}>
                  <View style={styles.statusPulseCircle} />
                </Animated.View>
              )}
            </View>
            <Text style={styles.statusText}>
              {isActive ? 'PROTOCOL ACTIVE' : 'STANDBY MODE'}
            </Text>
          </View>
        </Animated.View>

        {/* Action Button */}
        <Animated.View style={[buttonStyle, styles.buttonContainer]}>
          <TouchableOpacity 
            onPress={handlePress}
            style={styles.actionButton}
          >
            <View style={[
              styles.buttonInner,
              {backgroundColor: isActive ? '#ef4444' : '#3b82f6'}
            ]}>
              
              {/* Button glow effect */}
              {isActive && (
                <Animated.View style={[statusGlowStyle, styles.buttonGlow]}>
                  <View style={styles.buttonGlowCircle} />
                </Animated.View>
              )}
              
              <MaterialCommunityIcons 
                name={isActive ? "stop-circle" : "play-circle"} 
                size={28} 
                color="white" 
              />
              <Text style={styles.buttonText}>
                {isActive ? 'STOP PROTOCOL' : 'START PROTOCOL'}
              </Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Quick Stats */}
        <Animated.View style={[cardStyle, styles.statsContainer]}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={[styles.statIcon, {backgroundColor: 'rgba(59, 130, 246, 0.2)'}]}>
                <Ionicons name="time-outline" size={20} color="#60a5fa" />
              </View>
              <Text style={styles.statLabel}>Response Time</Text>
              <Text style={styles.statValue}>{"< 30s"}</Text>
            </View>
            
            <View style={styles.statItem}>
              <View style={[styles.statIcon, {backgroundColor: 'rgba(34, 197, 94, 0.2)'}]}>
                <Ionicons name="heart" size={20} color="#22c55e" />
              </View>
              <Text style={styles.statLabel}>Success Rate</Text>
              <Text style={styles.statValue}>98.5%</Text>
            </View>
            
            <View style={styles.statItem}>
              <View style={[styles.statIcon, {backgroundColor: 'rgba(168, 85, 247, 0.2)'}]}>
                <Ionicons name="shield-checkmark" size={20} color="#a855f7" />
              </View>
              <Text style={styles.statLabel}>Reliability</Text>
              <Text style={styles.statValue}>99.9%</Text>
            </View>
          </View>
        </Animated.View>
      </View>

      {/* Bottom Navigation Hint */}
      <Animated.View style={[cardStyle, styles.bottomHint]}>
        <View style={styles.hintBar} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1a1b3e',
  },
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(26, 27, 62, 0.9)',
  },
  floatingContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  floatingElement1: {
    position: 'absolute',
    top: height * 0.1,
    right: -width * 0.2,
  },
  floatingElement2: {
    position: 'absolute',
    bottom: height * 0.2,
    left: -width * 0.15,
  },
  topStatusBar: {
    paddingTop: 48,
    paddingHorizontal: 24,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineIndicator: {
    width: 8,
    height: 8,
    backgroundColor: '#22c55e',
    borderRadius: 4,
    marginRight: 8,
  },
  onlineText: {
    color: '#22c55e',
    fontSize: 14,
    fontWeight: '500',
  },
  timeText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    fontFamily: 'monospace',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  connectionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectionText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginLeft: 4,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  centralCard: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    position: 'relative',
    marginBottom: 24,
  },
  outerGlow: {
    position: 'absolute',
    top: -20,
    left: -20,
  },
  mainIconContainer: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  pulseOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  pulseCircle: {
    width: '100%',
    height: '100%',
    borderRadius: 64,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginBottom: 16,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDotContainer: {
    position: 'relative',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusPulse: {
    position: 'absolute',
    top: -8,
    left: -8,
    right: -8,
    bottom: -8,
  },
  statusPulseCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(34, 197, 94, 0.3)',
  },
  statusText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 12,
    letterSpacing: 1,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  actionButton: {
    position: 'relative',
    overflow: 'hidden',
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.46,
    shadowRadius: 11.14,
    elevation: 17,
  },
  buttonGlow: {
    position: 'absolute',
    top: -8,
    left: -8,
    right: -8,
    bottom: -8,
  },
  buttonGlowCircle: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    backgroundColor: 'rgba(239, 68, 68, 0.3)',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
    letterSpacing: 1,
  },
  statsContainer: {
    marginTop: 32,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
  },
  statValue: {
    color: 'white',
    fontWeight: '600',
  },
  bottomHint: {
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  hintBar: {
    width: 32,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    alignSelf: 'center',
  },
});

export default Home;