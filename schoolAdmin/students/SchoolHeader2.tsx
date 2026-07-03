import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

export function SchoolHeader({ school }) {
  if (!school) return null;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconContainer}>
          <Feather name="book-open" size={24} color="#2563eb" />
        </View>
        <View style={styles.titleContainer}>
          <Text style={styles.name}>{school.name}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Active</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Feather name="hash" size={16} color="#6b7280" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>KNEC Code</Text>
          <Text style={styles.detailValue}>{school.knecCode}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Feather name="map-pin" size={16} color="#6b7280" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>Address</Text>
          <Text style={styles.detailValue}>{school.address}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Feather name="phone" size={16} color="#6b7280" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>Phone</Text>
          <Text style={styles.detailValue}>{school.phone}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  
  titleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  
  badge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#16a34a',
  },
  
  divider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginBottom: 16,
  },
  
  detailsContainer: {
    gap: 12,
  },
  
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  detailIcon: {
    marginRight: 12,
    width: 20,
    textAlign: 'center',
  },
  
  detailLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
    width: 85,
  },
  
  detailValue: {
    fontSize: 14,
    color: '#1a1a1a',
    flex: 1,
    fontWeight: '400',
  },
});
