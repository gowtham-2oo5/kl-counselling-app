import { StyleSheet, View, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing, FontSizes, CommonStyles, Screen } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface CallParticipant {
  id: string;
  name: string;
  role: 'student' | 'faculty';
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
}

interface CallSession {
  id: string;
  startTime: Date;
  participants: CallParticipant[];
  isRecording: boolean;
  translationEnabled: boolean;
  selectedLanguage: string;
}

export default function VideoCallScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  
  const [callDuration, setCallDuration] = useState(0);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [translationEnabled, setTranslationEnabled] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  
  const [callSession] = useState<CallSession>({
    id: 'call-001',
    startTime: new Date(),
    participants: [
      {
        id: 'user-1',
        name: 'Alex Johnson',
        role: 'student',
        isAudioEnabled: true,
        isVideoEnabled: true,
      },
      {
        id: 'user-2',
        name: 'Dr. Sarah Wilson',
        role: 'faculty',
        isAudioEnabled: true,
        isVideoEnabled: true,
      },
    ],
    isRecording: false,
    translationEnabled: false,
    selectedLanguage: 'English',
  });

  // Timer for call duration
  useEffect(() => {
    const interval = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Auto-hide controls after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowControls(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showControls]);

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    Alert.alert(
      'End Call',
      'Are you sure you want to end this call?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'End Call', 
          style: 'destructive', 
          onPress: () => {
            console.log('Call ended');
            router.back();
          }
        },
      ]
    );
  };

  const handleToggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
  };

  const handleToggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
  };

  const handleToggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
  };

  const handleToggleRecording = () => {
    Alert.alert(
      isRecording ? 'Stop Recording' : 'Start Recording',
      isRecording 
        ? 'Stop recording this session? The recording will be saved securely.'
        : 'Start recording this session? Both participants will be notified.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: isRecording ? 'Stop Recording' : 'Start Recording', 
          onPress: () => {
            setIsRecording(!isRecording);
            console.log(isRecording ? 'Recording stopped' : 'Recording started');
          }
        },
      ]
    );
  };

  const handleToggleTranslation = () => {
    setTranslationEnabled(!translationEnabled);
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const renderVideoFeed = (participant: CallParticipant, isMainView: boolean = false) => (
    <View 
      key={participant.id}
      style={[
        styles.videoContainer,
        isMainView ? styles.mainVideoContainer : styles.thumbnailVideoContainer,
        { backgroundColor: colors.surface }
      ]}
    >
      {participant.isVideoEnabled ? (
        // Mock video view - replace with actual video component
        <View style={styles.videoPlaceholder}>
          <ThemedText style={[styles.videoPlaceholderText, { color: colors.textSecondary }]}>
            📹 Video Feed
          </ThemedText>
        </View>
      ) : (
        <View style={[styles.avatarView, { backgroundColor: colors.primary }]}>
          <ThemedText style={styles.avatarText}>
            {participant.name.split(' ').map(n => n[0]).join('')}
          </ThemedText>
        </View>
      )}
      
      <View style={[styles.participantInfo, { backgroundColor: colors.background + 'DD' }]}>
        <ThemedText style={[styles.participantName, { color: colors.text }]}>
          {participant.name}
        </ThemedText>
        <View style={styles.participantStatus}>
          {!participant.isAudioEnabled && (
            <Ionicons name="mic-off" size={12} color={colors.error} />
          )}
          {!participant.isVideoEnabled && (
            <Ionicons name="videocam-off" size={12} color={colors.error} />
          )}
        </View>
      </View>
    </View>
  );

  const renderCallControls = () => (
    <View style={[styles.controlsContainer, { backgroundColor: colors.background + 'F0' }]}>
      <View style={styles.controlsRow}>
        {/* Audio Control */}
        <TouchableOpacity
          style={[
            styles.controlButton,
            { backgroundColor: isAudioEnabled ? colors.surface : colors.error }
          ]}
          onPress={handleToggleAudio}
          accessibilityLabel={isAudioEnabled ? 'Mute microphone' : 'Unmute microphone'}
          accessibilityRole="button"
        >
          <Ionicons 
            name={isAudioEnabled ? 'mic' : 'mic-off'} 
            size={24} 
            color={isAudioEnabled ? colors.text : 'white'} 
          />
        </TouchableOpacity>

        {/* Video Control */}
        <TouchableOpacity
          style={[
            styles.controlButton,
            { backgroundColor: isVideoEnabled ? colors.surface : colors.error }
          ]}
          onPress={handleToggleVideo}
          accessibilityLabel={isVideoEnabled ? 'Turn off camera' : 'Turn on camera'}
          accessibilityRole="button"
        >
          <Ionicons 
            name={isVideoEnabled ? 'videocam' : 'videocam-off'} 
            size={24} 
            color={isVideoEnabled ? colors.text : 'white'} 
          />
        </TouchableOpacity>

        {/* Speaker Control */}
        <TouchableOpacity
          style={[
            styles.controlButton,
            { backgroundColor: isSpeakerOn ? colors.primary : colors.surface }
          ]}
          onPress={handleToggleSpeaker}
          accessibilityLabel={isSpeakerOn ? 'Turn off speaker' : 'Turn on speaker'}
          accessibilityRole="button"
        >
          <Ionicons 
            name={isSpeakerOn ? 'volume-high' : 'volume-medium'} 
            size={24} 
            color={isSpeakerOn ? 'white' : colors.text} 
          />
        </TouchableOpacity>

        {/* Translation Control */}
        <TouchableOpacity
          style={[
            styles.controlButton,
            { backgroundColor: translationEnabled ? colors.primary : colors.surface }
          ]}
          onPress={handleToggleTranslation}
          accessibilityLabel={translationEnabled ? 'Turn off translation' : 'Turn on translation'}
          accessibilityRole="button"
        >
          <Ionicons 
            name="language" 
            size={24} 
            color={translationEnabled ? 'white' : colors.text} 
          />
        </TouchableOpacity>

        {/* Recording Control */}
        <TouchableOpacity
          style={[
            styles.controlButton,
            { backgroundColor: isRecording ? colors.error : colors.surface }
          ]}
          onPress={handleToggleRecording}
          accessibilityLabel={isRecording ? 'Stop recording' : 'Start recording'}
          accessibilityRole="button"
        >
          <Ionicons 
            name="radio-button-on" 
            size={24} 
            color={isRecording ? 'white' : colors.text} 
          />
        </TouchableOpacity>

        {/* End Call */}
        <TouchableOpacity
          style={[styles.controlButton, styles.endCallButton, { backgroundColor: colors.error }]}
          onPress={handleEndCall}
          accessibilityLabel="End call"
          accessibilityRole="button"
        >
          <Ionicons name="call" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderHeader = () => (
    <View style={[styles.header, { backgroundColor: colors.background + 'F0' }]}>
      <TouchableOpacity
        style={[styles.headerButton, { backgroundColor: colors.surface }]}
        onPress={handleMinimize}
        accessibilityLabel="Minimize call"
        accessibilityRole="button"
      >
        <Ionicons name={isMinimized ? 'expand' : 'contract'} size={20} color={colors.text} />
      </TouchableOpacity>

      <View style={styles.callInfo}>
        <ThemedText style={[styles.callTitle, { color: colors.text }]}>
          Counseling Session
        </ThemedText>
        <ThemedText style={[styles.callDuration, { color: colors.textSecondary }]}>
          {formatDuration(callDuration)}
        </ThemedText>
      </View>

      {isRecording && (
        <View style={[styles.recordingIndicator, { backgroundColor: colors.error }]}>
          <View style={styles.recordingDot} />
          <ThemedText style={styles.recordingText}>REC</ThemedText>
        </View>
      )}
    </View>
  );

  const renderTranslationSubtitles = () => (
    translationEnabled && (
      <View style={[styles.subtitlesContainer, { backgroundColor: colors.background + 'F0' }]}>
        <ThemedText style={[styles.subtitlesText, { color: colors.text }]}>
          🌐 Live translation is active
        </ThemedText>
        <ThemedText style={[styles.subtitlesLive, { color: colors.textSecondary }]}>
          [Dr. Wilson]: "How are you feeling today about our previous discussion?"
        </ThemedText>
      </View>
    )
  );

  if (isMinimized) {
    return (
      <View style={[styles.minimizedContainer, { backgroundColor: colors.primary }]}>
        <TouchableOpacity
          style={styles.minimizedContent}
          onPress={handleMinimize}
          accessibilityLabel="Expand call"
          accessibilityRole="button"
        >
          <View style={styles.minimizedInfo}>
            <Ionicons name="videocam" size={16} color="white" />
            <ThemedText style={styles.minimizedText}>
              {formatDuration(callDuration)}
            </ThemedText>
          </View>
          <TouchableOpacity
            onPress={handleEndCall}
            accessibilityLabel="End call"
            accessibilityRole="button"
          >
            <Ionicons name="call" size={20} color="white" />
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        style={styles.videoArea}
        onPress={() => setShowControls(!showControls)}
        activeOpacity={1}
        accessibilityLabel="Toggle call controls"
        accessibilityRole="button"
      >
        {renderHeader()}

        {/* Main video view */}
        <View style={styles.mainVideoArea}>
          {renderVideoFeed(callSession.participants[1], true)}
        </View>

        {/* Thumbnail video (self-view) */}
        <View style={styles.thumbnailArea}>
          {renderVideoFeed(callSession.participants[0])}
        </View>

        {renderTranslationSubtitles()}

        {showControls && renderCallControls()}
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    paddingTop: Spacing.xl,
    justifyContent: 'space-between',
  },
  headerButton: {
    padding: Spacing.sm,
    borderRadius: Spacing.sm,
    minWidth: 40,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callInfo: {
    alignItems: 'center',
    flex: 1,
  },
  callTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
  },
  callDuration: {
    fontSize: FontSizes.sm,
    marginTop: Spacing.xs,
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    gap: Spacing.xs,
  },
  recordingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'white',
  },
  recordingText: {
    color: 'white',
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  mainVideoArea: {
    flex: 1,
    margin: Spacing.sm,
    borderRadius: Spacing.md,
    overflow: 'hidden',
  },
  thumbnailArea: {
    position: 'absolute',
    top: 100,
    right: Spacing.md,
    width: 120,
    height: 160,
    borderRadius: Spacing.sm,
    overflow: 'hidden',
    boxShadow: '0px 2px 4px rgba(0,0,0,0.3)',
  },
  videoContainer: {
    flex: 1,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainVideoContainer: {
    minHeight: 400,
  },
  thumbnailVideoContainer: {
    width: 120,
    height: 160,
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  videoPlaceholderText: {
    fontSize: FontSizes.lg,
  },
  avatarView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  avatarText: {
    color: 'white',
    fontSize: FontSizes['3xl'],
    fontWeight: '700',
  },
  participantInfo: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.sm,
    right: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.xs,
  },
  participantName: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  participantStatus: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  subtitlesContainer: {
    position: 'absolute',
    bottom: 120,
    left: Spacing.md,
    right: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
  },
  subtitlesText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  subtitlesLive: {
    fontSize: FontSizes.sm,
    lineHeight: FontSizes.sm * 1.4,
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  controlButton: {
    padding: Spacing.md,
    borderRadius: 30,
    minWidth: 60,
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 2px 4px rgba(0,0,0,0.2)',
  },
  endCallButton: {
    transform: [{ rotate: '135deg' }],
  },
  minimizedContainer: {
    position: 'absolute',
    top: 100,
    right: Spacing.md,
    borderRadius: Spacing.lg,
    boxShadow: '0px 4px 8px rgba(0,0,0,0.3)',
  },
  minimizedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.md,
  },
  minimizedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  minimizedText: {
    color: 'white',
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
});
