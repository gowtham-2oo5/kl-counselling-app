import { StyleSheet, View, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useMemo } from 'react';
import { ThemedText } from '@/components/themed-text';
import { SafeAreaWrapper } from '@/components/safe-area-wrapper';
import { Colors, Spacing, FontSizes, CommonStyles } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const facultyMentors = [
  {
    id: '1',
    name: 'Dr. Sarah Wilson',
    photo: 'SW',
    expertise: 'Anxiety & Depression',
    modes: ['Video', 'Voice', 'Chat'],
    availability: 'Mon-Fri 9AM-5PM',
    rating: 4.9,
    experience: '12 years',
    nextSlot: 'Today 2:00 PM',
    availableNow: true
  },
  {
    id: '2', 
    name: 'Dr. Michael Chen',
    photo: 'MC',
    expertise: 'Academic Stress',
    modes: ['Video', 'Chat'],
    availability: 'Tue-Thu 10AM-6PM',
    rating: 4.8,
    experience: '8 years',
    nextSlot: 'Tomorrow 11:00 AM',
    availableNow: false
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    photo: 'ER', 
    expertise: 'Relationship Issues',
    modes: ['Video', 'Voice'],
    availability: 'Mon-Wed 1PM-7PM',
    rating: 4.9,
    experience: '15 years',
    nextSlot: 'Friday 3:30 PM',
    availableNow: false
  },
  {
    id: '4',
    name: 'Dr. James Thompson',
    photo: 'JT',
    expertise: 'Career Counseling',
    modes: ['Video', 'Voice', 'Chat'],
    availability: 'Mon-Fri 8AM-4PM',
    rating: 4.7,
    experience: '10 years',
    nextSlot: 'Today 4:00 PM',
    availableNow: true
  },
  {
    id: '5',
    name: 'Dr. Lisa Park',
    photo: 'LP',
    expertise: 'Social Anxiety',
    modes: ['Chat', 'Voice'],
    availability: 'Wed-Fri 12PM-8PM',
    rating: 4.8,
    experience: '6 years',
    nextSlot: 'Thursday 1:00 PM',
    availableNow: false
  },
  {
    id: '6',
    name: 'Dr. Robert Kumar',
    photo: 'RK',
    expertise: 'Study Skills & Focus',
    modes: ['Video', 'Chat'],
    availability: 'Tue-Sat 10AM-6PM',
    rating: 4.6,
    experience: '14 years',
    nextSlot: 'Today 5:30 PM',
    availableNow: true
  },
  {
    id: '7',
    name: 'Dr. Maria Santos',
    photo: 'MS',
    expertise: 'Grief & Loss',
    modes: ['Video', 'Voice'],
    availability: 'Mon-Thu 9AM-5PM',
    rating: 4.9,
    experience: '18 years',
    nextSlot: 'Monday 10:00 AM',
    availableNow: false
  }
];

export default function StudentCounseling() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  const filters = ['All', 'Video', 'Voice', 'Chat', 'Available Now'];

  const filteredAndSortedMentors = useMemo(() => {
    let filtered = facultyMentors;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(mentor => 
        mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mentor.expertise.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply mode/availability filter
    if (activeFilter !== 'All') {
      if (activeFilter === 'Available Now') {
        filtered = filtered.filter(mentor => mentor.availableNow);
      } else {
        filtered = filtered.filter(mentor => 
          mentor.modes.includes(activeFilter)
        );
      }
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'experience':
          return parseInt(b.experience) - parseInt(a.experience);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, activeFilter, sortBy]);

  const handleBookSession = (mentorId: string) => {
    console.log(`Booking session with mentor ${mentorId}`);
  };

  const renderMentorCard = (mentor: typeof facultyMentors[0]) => (
    <View key={mentor.id} style={[styles.mentorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.mentorHeader}>
        <View style={[styles.mentorPhoto, { backgroundColor: colors.primary }]}>
          <ThemedText style={styles.mentorInitials}>{mentor.photo}</ThemedText>
          {mentor.availableNow && (
            <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
          )}
        </View>
        
        <View style={styles.mentorInfo}>
          <View style={styles.nameRow}>
            <ThemedText style={[styles.mentorName, { color: colors.text }]}>
              {mentor.name}
            </ThemedText>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={12} color={colors.warning} />
              <ThemedText style={[styles.rating, { color: colors.textSecondary }]}>
                {mentor.rating}
              </ThemedText>
            </View>
          </View>
          <ThemedText style={[styles.mentorExpertise, { color: colors.primary }]}>
            {mentor.expertise}
          </ThemedText>
          <ThemedText style={[styles.nextSlot, { color: mentor.availableNow ? colors.success : colors.textSecondary }]}>
            {mentor.availableNow ? '🟢 Available now' : `Next: ${mentor.nextSlot}`}
          </ThemedText>
        </View>
      </View>

      <View style={styles.mentorActions}>
        <View style={styles.modeChips}>
          {mentor.modes.slice(0, 2).map((mode, idx) => (
            <View key={idx} style={[styles.modeChip, { backgroundColor: colors.primary + '20' }]}>
              <ThemedText style={[styles.modeText, { color: colors.primary }]}>
                {mode}
              </ThemedText>
            </View>
          ))}
        </View>
        <TouchableOpacity 
          style={[styles.bookButton, { backgroundColor: mentor.availableNow ? colors.success : colors.primary }]}
          onPress={() => handleBookSession(mentor.id)}
        >
          <ThemedText style={styles.bookButtonText}>
            {mentor.availableNow ? 'Connect Now' : 'Book'}
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaWrapper scrollable>
      <View style={styles.header}>
        <ThemedText style={[styles.title, { color: colors.text }]}>
          Find Your Mentor
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
          Connect with experienced faculty counselors
        </ThemedText>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="search" size={20} color={colors.icon} />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search by name or expertise..."
          placeholderTextColor={colors.icon}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={colors.icon} />
          </TouchableOpacity>
        )}
      </View>

      {/* Quick Filters */}
      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['Available Now', 'Video', 'Chat'].map((filter) => (
            <TouchableOpacity 
              key={filter}
              style={[
                styles.quickFilter, 
                { 
                  backgroundColor: activeFilter === filter ? colors.primary : colors.surface,
                  borderColor: colors.border 
                }
              ]}
              onPress={() => setActiveFilter(activeFilter === filter ? 'All' : filter)}
            >
              <ThemedText style={[
                styles.filterText, 
                { color: activeFilter === filter ? 'white' : colors.text }
              ]}>
                {filter === 'Available Now' ? '🟢 Available' : filter}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Results Count */}
      <View style={styles.resultsHeader}>
        <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
          Available Mentors ({filteredAndSortedMentors.length})
        </ThemedText>
      </View>
      
      {/* Mentors List */}
      {filteredAndSortedMentors.length > 0 ? (
        filteredAndSortedMentors.map(renderMentorCard)
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="search" size={48} color={colors.icon} />
          <ThemedText style={[styles.emptyText, { color: colors.textSecondary }]}>
            No mentors found matching your criteria
          </ThemedText>
        </View>
      )}
    </SafeAreaWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSizes['3xl'],
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: Spacing.sm,
    lineHeight: FontSizes['3xl'] * 1.2,
  },
  subtitle: {
    fontSize: FontSizes.base,
    textAlign: 'center',
    lineHeight: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.base,
    paddingVertical: Spacing.xs,
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  sortLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  sortChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.sm,
    borderWidth: 1,
    marginRight: Spacing.xs,
    minHeight: 32,
    justifyContent: 'center',
  },
  sortText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  filterSection: {
    marginBottom: Spacing.md,
  },
  quickFilter: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.lg,
    borderWidth: 1,
    marginRight: Spacing.sm,
    minHeight: 32,
    justifyContent: 'center',
  },
  filterText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  resultsHeader: {
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    lineHeight: FontSizes.xl * 1.2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    gap: Spacing.md,
  },
  emptyText: {
    fontSize: FontSizes.base,
    textAlign: 'center',
  },
  mentorCard: {
    padding: Spacing.md,
    borderRadius: Spacing.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
    boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
  },
  mentorHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  mentorPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
    position: 'relative',
  },
  mentorInitials: {
    color: 'white',
    fontSize: FontSizes.base,
    fontWeight: '700',
  },
  statusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'white',
  },
  mentorInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  mentorName: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  rating: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  mentorExpertise: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  nextSlot: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
  },
  mentorActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modeChips: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  modeChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Spacing.sm,
  },
  modeText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  bookButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Spacing.sm,
    minHeight: 36,
    justifyContent: 'center',
  },
  bookButtonText: {
    color: 'white',
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
});
