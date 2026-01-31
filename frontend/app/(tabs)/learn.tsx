import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import apiClient from '../../services/api';
import { API } from '../../constants/API';
import { Colors } from '../../constants/Colors';
import Loading from '../../components/Loading';
import { useRouter } from 'expo-router';

interface ScamType {
  value: string;
  label: string;
  icon: string;
  color: string;
}

const scamTypes: ScamType[] = [
  { value: 'otp', label: 'OTP Scam', icon: 'key', color: Colors.alertRed },
  { value: 'delivery', label: 'Fake Delivery', icon: 'cube', color: Colors.warningOrange },
  { value: 'job', label: 'Job Scam', icon: 'briefcase', color: Colors.primaryBlue },
  { value: 'bank_kyc', label: 'KYC Update', icon: 'card', color: Colors.highRisk },
  { value: 'lottery', label: 'Lottery/Prize', icon: 'gift', color: Colors.mediumRisk },
  { value: 'investment', label: 'Investment Scam', icon: 'trending-up', color: Colors.accent },
  { value: 'romance', label: 'Romance Scam', icon: 'heart', color: Colors.alertRed },
  { value: 'tech_support', label: 'Tech Support', icon: 'desktop', color: Colors.gray },
  { value: 'impersonation', label: 'Impersonation', icon: 'person', color: Colors.warningOrange },
  { value: 'loan', label: 'Loan Scam', icon: 'cash', color: Colors.highRisk },
];

export default function LearnScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Learn About Scams</Text>
          <Text style={styles.headerSubtitle}>
            Tap on any category to learn more about that type of scam
          </Text>
        </View>

        <View style={styles.grid}>
          {scamTypes.map((type, index) => (
            <TouchableOpacity
              key={type.value}
              style={styles.card}
              onPress={() => {
                // Navigate to category detail page
                console.log('Navigate to:', type.value);
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.iconContainer, { backgroundColor: type.color + '20' }]}>
                <Ionicons name={type.icon as any} size={32} color={type.color} />
              </View>
              <Text style={styles.cardLabel}>{type.label}</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.helpSection}>
          <View style={styles.helpCard}>
            <Ionicons name="call" size={32} color={Colors.primaryBlue} />
            <View style={styles.helpContent}>
              <Text style={styles.helpTitle}>Need Help?</Text>
              <Text style={styles.helpText}>Call National Cybercrime Helpline</Text>
              <Text style={styles.helpNumber}>1930</Text>
            </View>
          </View>

          <View style={styles.helpCard}>
            <Ionicons name="globe" size={32} color={Colors.safeGreen} />
            <View style={styles.helpContent}>
              <Text style={styles.helpTitle}>Report Online</Text>
              <Text style={styles.helpText}>Cyber Crime Portal</Text>
              <Text style={styles.helpLink}>cybercrime.gov.in</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightBackground,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.darkText,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.gray,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  card: {
    width: '50%',
    padding: 8,
  },
  iconContainer: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: Colors.white,
  },
  cardLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.darkText,
    textAlign: 'center',
    marginBottom: 4,
  },
  helpSection: {
    marginTop: 32,
  },
  helpCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  helpContent: {
    flex: 1,
    marginLeft: 16,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.darkText,
    marginBottom: 4,
  },
  helpText: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 4,
  },
  helpNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primaryBlue,
  },
  helpLink: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.accent,
  },
});
