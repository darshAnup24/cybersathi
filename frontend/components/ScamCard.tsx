import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/Colors';
import { Scam } from '../types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface ScamCardProps {
  scam: Scam;
}

export default function ScamCard({ scam }: ScamCardProps) {
  const router = useRouter();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return Colors.highRisk;
      case 'medium':
        return Colors.mediumRisk;
      default:
        return Colors.lowRisk;
    }
  };

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => router.push(`/scam/${scam.id}`)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(scam.severity) }]}>
          <Text style={styles.severityText}>{scam.severity.toUpperCase()}</Text>
        </View>
        {scam.trending && (
          <View style={styles.trendingBadge}>
            <Ionicons name="flame" size={16} color={Colors.warningOrange} />
            <Text style={styles.trendingText}>Trending</Text>
          </View>
        )}
      </View>
      
      <Text style={styles.title}>{scam.title.en}</Text>
      <Text style={styles.description} numberOfLines={3}>
        {scam.description.en}
      </Text>
      
      <View style={styles.footer}>
        <View style={styles.reportCount}>
          <Ionicons name="warning-outline" size={16} color={Colors.gray} />
          <Text style={styles.reportCountText}>{scam.report_count} reports</Text>
        </View>
        <View style={styles.arrow}>
          <Text style={styles.readMore}>Read more</Text>
          <Ionicons name="chevron-forward" size={16} color={Colors.primaryBlue} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
  },
  severityText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  trendingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.lightBackground,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  trendingText: {
    color: Colors.warningOrange,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.darkText,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: Colors.gray,
    lineHeight: 20,
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reportCount: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reportCountText: {
    fontSize: 12,
    color: Colors.gray,
    marginLeft: 4,
  },
  arrow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  readMore: {
    fontSize: 14,
    color: Colors.primaryBlue,
    fontWeight: '600',
    marginRight: 4,
  },
});
