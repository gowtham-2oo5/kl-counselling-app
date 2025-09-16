import { StyleSheet, View, ScrollView, TouchableOpacity, Modal, Alert, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaWrapper } from '@/components/safe-area-wrapper';
import { Colors, Spacing, FontSizes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
];

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export default function FacultyAppointments() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [activeTab, setActiveTab] = useState<'schedule' | 'availability'>('schedule');
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [availableSlots, setAvailableSlots] = useState<{[key: string]: string[]}>({});
  const [showCustomTimeModal, setShowCustomTimeModal] = useState(false);
  const [customTime, setCustomTime] = useState('');
  const [selectedDayForCustom, setSelectedDayForCustom] = useState<string | null>(null);

  const appointments = [
    { id: '1', student: 'Alex Johnson', time: '10:00 AM', date: 'Today', type: 'Video', topic: 'Anxiety management', status: 'confirmed', avatar: 'AJ' },
    { id: '2', student: 'Sarah Kim', time: '2:00 PM', date: 'Today', type: 'Chat', topic: 'Academic stress', status: 'pending', avatar: 'SK' },
    { id: '3', student: 'Mike Rodriguez', time: '4:30 PM', date: 'Today', type: 'Video', topic: 'Depression support', status: 'confirmed', avatar: 'MR' },
    { id: '4', student: 'Emma Wilson', time: '11:00 AM', date: 'Tomorrow', type: 'Voice', topic: 'Social anxiety', status: 'pending', avatar: 'EW' },
  ];

  const handleToggleSlot = (day: string, slot: string) => {
    setAvailableSlots(prev => {
      const daySlots = prev[day] || [];
      const isAvailable = daySlots.includes(slot);
      
      if (isAvailable) {
        return { ...prev, [day]: daySlots.filter(s => s !== slot) };
      } else {
        return { ...prev, [day]: [...daySlots, slot] };
      }
    });
  };

  const handleConfirmAppointment = (id: string) => {
    Alert.alert('Confirm Appointment', 'Accept this appointment request?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Accept', onPress: () => console.log('Accepted:', id) }
    ]);
  };

  const handleCancelSlot = (day: string, slot: string) => {
    Alert.alert('Cancel Time Slot', 'Remove this available time slot?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => handleToggleSlot(day, slot) }
    ]);
  };

  const handleAddCustomTime = (day: string) => {
    setSelectedDayForCustom(day);
    setCustomTime('');
    setShowCustomTimeModal(true);
  };

  const handleSaveCustomTime = () => {
    if (customTime.trim() && selectedDayForCustom) {
      const timeRegex = /^(1[0-2]|0?[1-9]):([0-5][0-9])\s?(AM|PM)$/i;
      if (timeRegex.test(customTime.trim())) {
        handleToggleSlot(selectedDayForCustom, customTime.trim());
        setShowCustomTimeModal(false);
        setCustomTime('');
        setSelectedDayForCustom(null);
      } else {
        Alert.alert('Invalid Time', 'Please enter time in format: 10:30 AM or 2:15 PM');
      }
    }
  };

  return (
    <SafeAreaWrapper>
      <View style={styles.header}>
        <ThemedText style={[styles.title, { color: colors.text }]}>
          Appointments & Availability
        </ThemedText>
        
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, { backgroundColor: activeTab === 'schedule' ? colors.primary : colors.surface }]}
            onPress={() => setActiveTab('schedule')}
          >
            <Ionicons name="calendar" size={20} color={activeTab === 'schedule' ? 'white' : colors.text} />
            <ThemedText style={[styles.tabText, { color: activeTab === 'schedule' ? 'white' : colors.text }]}>
              Schedule
            </ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.tab, { backgroundColor: activeTab === 'availability' ? colors.primary : colors.surface }]}
            onPress={() => setActiveTab('availability')}
          >
            <Ionicons name="time" size={20} color={activeTab === 'availability' ? 'white' : colors.text} />
            <ThemedText style={[styles.tabText, { color: activeTab === 'availability' ? 'white' : colors.text }]}>
              Availability
            </ThemedText>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'schedule' ? (
          <View>
            <View style={styles.sectionHeader}>
              <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Today's Appointments</ThemedText>
              <View style={[styles.countBadge, { backgroundColor: colors.primary }]}>
                <ThemedText style={styles.countText}>{appointments.filter(a => a.date === 'Today').length}</ThemedText>
              </View>
            </View>
            
            {appointments.filter(a => a.date === 'Today').map((appointment) => (
              <View key={appointment.id} style={[styles.appointmentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                  <ThemedText style={styles.avatarText}>{appointment.avatar}</ThemedText>
                </View>
                
                <View style={styles.appointmentInfo}>
                  <View style={styles.appointmentHeader}>
                    <ThemedText style={[styles.studentName, { color: colors.text }]}>{appointment.student}</ThemedText>
                    <View style={[styles.statusBadge, { backgroundColor: appointment.status === 'confirmed' ? colors.success + '20' : colors.warning + '20' }]}>
                      <ThemedText style={[styles.statusText, { color: appointment.status === 'confirmed' ? colors.success : colors.warning }]}>
                        {appointment.status}
                      </ThemedText>
                    </View>
                  </View>
                  
                  <ThemedText style={[styles.appointmentTime, { color: colors.textSecondary }]}>
                    {appointment.time} • {appointment.type}
                  </ThemedText>
                  <ThemedText style={[styles.appointmentTopic, { color: colors.textSecondary }]}>
                    {appointment.topic}
                  </ThemedText>
                </View>
                
                <View style={styles.appointmentActions}>
                  {appointment.status === 'pending' ? (
                    <TouchableOpacity 
                      style={[styles.actionButton, { backgroundColor: colors.success }]}
                      onPress={() => handleConfirmAppointment(appointment.id)}
                    >
                      <Ionicons name="checkmark" size={16} color="white" />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.primary }]}>
                      <Ionicons name="videocam" size={16} color="white" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
            
            <View style={styles.sectionHeader}>
              <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Upcoming</ThemedText>
            </View>
            
            {appointments.filter(a => a.date !== 'Today').map((appointment) => (
              <View key={appointment.id} style={[styles.appointmentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[styles.avatar, { backgroundColor: colors.secondary }]}>
                  <ThemedText style={styles.avatarText}>{appointment.avatar}</ThemedText>
                </View>
                
                <View style={styles.appointmentInfo}>
                  <ThemedText style={[styles.studentName, { color: colors.text }]}>{appointment.student}</ThemedText>
                  <ThemedText style={[styles.appointmentTime, { color: colors.textSecondary }]}>
                    {appointment.date} • {appointment.time} • {appointment.type}
                  </ThemedText>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View>
            <View style={styles.availabilityHeader}>
              <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Set Your Available Hours</ThemedText>
              <TouchableOpacity 
                style={[styles.addButton, { backgroundColor: colors.primary }]}
                onPress={() => setShowAvailabilityModal(true)}
              >
                <Ionicons name="add" size={20} color="white" />
                <ThemedText style={styles.addButtonText}>Add Slots</ThemedText>
              </TouchableOpacity>
            </View>
            
            {weekDays.map(day => (
              <View key={day} style={[styles.dayCard, { backgroundColor: colors.surface }]}>
                <View style={styles.dayHeader}>
                  <ThemedText style={[styles.dayTitle, { color: colors.text }]}>{day}</ThemedText>
                  <TouchableOpacity 
                    style={[styles.addCustomButton, { backgroundColor: colors.primary + '20' }]}
                    onPress={() => handleAddCustomTime(day)}
                  >
                    <Ionicons name="add" size={16} color={colors.primary} />
                    <ThemedText style={[styles.addCustomText, { color: colors.primary }]}>Custom</ThemedText>
                  </TouchableOpacity>
                </View>
                <View style={styles.slotsContainer}>
                  {(availableSlots[day] || []).length === 0 ? (
                    <ThemedText style={[styles.noSlotsText, { color: colors.textSecondary }]}>No available slots</ThemedText>
                  ) : (
                    availableSlots[day]?.map(slot => (
                      <TouchableOpacity 
                        key={slot}
                        style={[styles.slotChip, { backgroundColor: colors.primary + '20', borderColor: colors.primary }]}
                        onPress={() => handleCancelSlot(day, slot)}
                      >
                        <ThemedText style={[styles.slotText, { color: colors.primary }]}>{slot}</ThemedText>
                        <Ionicons name="close" size={14} color={colors.primary} />
                      </TouchableOpacity>
                    ))
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
      
      <Modal visible={showAvailabilityModal} animationType="slide" presentationStyle="pageSheet">
        <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <TouchableOpacity onPress={() => setShowAvailabilityModal(false)}>
              <ThemedText style={[styles.modalCancel, { color: colors.textSecondary }]}>Cancel</ThemedText>
            </TouchableOpacity>
            <ThemedText style={[styles.modalTitle, { color: colors.text }]}>Add Available Slots</ThemedText>
            <TouchableOpacity onPress={() => setShowAvailabilityModal(false)}>
              <ThemedText style={[styles.modalDone, { color: colors.primary }]}>Done</ThemedText>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            {weekDays.map(day => (
              <View key={day} style={styles.modalDaySection}>
                <View style={styles.modalDayHeader}>
                  <ThemedText style={[styles.modalDayTitle, { color: colors.text }]}>{day}</ThemedText>
                  <TouchableOpacity 
                    style={[styles.modalCustomButton, { backgroundColor: colors.secondary }]}
                    onPress={() => handleAddCustomTime(day)}
                  >
                    <Ionicons name="time" size={16} color="white" />
                    <ThemedText style={styles.modalCustomText}>Custom Time</ThemedText>
                  </TouchableOpacity>
                </View>
                <View style={styles.modalSlotsGrid}>
                  {timeSlots.map(slot => {
                    const isSelected = availableSlots[day]?.includes(slot);
                    return (
                      <TouchableOpacity
                        key={slot}
                        style={[
                          styles.modalSlotButton,
                          {
                            backgroundColor: isSelected ? colors.primary : colors.surface,
                            borderColor: colors.border
                          }
                        ]}
                        onPress={() => handleToggleSlot(day, slot)}
                      >
                        <ThemedText style={[styles.modalSlotText, { color: isSelected ? 'white' : colors.text }]}>
                          {slot}
                        </ThemedText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </Modal>
      
      <Modal visible={showCustomTimeModal} animationType="slide" presentationStyle="formSheet">
        <View style={[styles.customTimeModal, { backgroundColor: colors.background }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <TouchableOpacity onPress={() => setShowCustomTimeModal(false)}>
              <ThemedText style={[styles.modalCancel, { color: colors.textSecondary }]}>Cancel</ThemedText>
            </TouchableOpacity>
            <ThemedText style={[styles.modalTitle, { color: colors.text }]}>Add Custom Time</ThemedText>
            <TouchableOpacity onPress={handleSaveCustomTime}>
              <ThemedText style={[styles.modalDone, { color: colors.primary }]}>Add</ThemedText>
            </TouchableOpacity>
          </View>
          
          <View style={styles.customTimeContent}>
            <ThemedText style={[styles.customTimeLabel, { color: colors.text }]}>Enter time for {selectedDayForCustom}</ThemedText>
            <TextInput
              style={[styles.customTimeInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]}
              placeholder="e.g., 10:30 AM or 2:15 PM"
              placeholderTextColor={colors.textSecondary}
              value={customTime}
              onChangeText={setCustomTime}
              autoCapitalize="characters"
              autoFocus
            />
            <ThemedText style={[styles.customTimeHint, { color: colors.textSecondary }]}>Format: HH:MM AM/PM</ThemedText>
          </View>
        </View>
      </Modal>
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  tabContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
    gap: Spacing.xs,
  },
  tabText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },
  countBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countText: {
    color: 'white',
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Spacing.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  avatarText: {
    color: 'white',
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  studentName: {
    fontSize: FontSizes.base,
    fontWeight: '700',
  },
  appointmentTime: {
    fontSize: FontSizes.sm,
    marginBottom: 2,
  },
  appointmentTopic: {
    fontSize: FontSizes.sm,
  },
  statusBadge: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: Spacing.xs,
  },
  statusText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  appointmentActions: {
    marginLeft: Spacing.sm,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  availabilityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    gap: 4,
  },
  addButtonText: {
    color: 'white',
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  dayCard: {
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  dayTitle: {
    fontSize: FontSizes.base,
    fontWeight: '700',
  },
  addCustomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
    paddingVertical: 4,
    borderRadius: Spacing.xs,
    gap: 4,
  },
  addCustomText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  slotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  noSlotsText: {
    fontSize: FontSizes.sm,
    fontStyle: 'italic',
  },
  slotChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    gap: 4,
  },
  slotText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
  },
  modalCancel: {
    fontSize: FontSizes.base,
  },
  modalTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
  },
  modalDone: {
    fontSize: FontSizes.base,
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: Spacing.md,
  },
  modalDaySection: {
    marginBottom: Spacing.lg,
  },
  modalDayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  modalDayTitle: {
    fontSize: FontSizes.base,
    fontWeight: '700',
  },
  modalCustomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Spacing.xs,
    gap: 4,
  },
  modalCustomText: {
    color: 'white',
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  modalSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  modalSlotButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    minWidth: 80,
    alignItems: 'center',
  },
  modalSlotText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
  },
  customTimeModal: {
    flex: 1,
  },
  customTimeContent: {
    padding: Spacing.lg,
    alignItems: 'center',
  },
  customTimeLabel: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  customTimeInput: {
    width: '100%',
    padding: Spacing.md,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    fontSize: FontSizes.lg,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  customTimeHint: {
    fontSize: FontSizes.sm,
    textAlign: 'center',
  },
});
