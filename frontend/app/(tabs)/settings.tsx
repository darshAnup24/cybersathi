import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';

export default function SettingsScreen() {
  const router = useRouter();

  const handleResetOnboarding = async () => {
    Alert.alert(
      'Reset Onboarding',
      'This will show the onboarding screens again when you restart the app.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('@onboarding_completed');
            Alert.alert('Success', 'Onboarding will be shown on next app launch');
          },
        },
      ]
    );
  };

  const handleReportCyberCrime = () => {
    Linking.openURL('https://cybercrime.gov.in');
  };

  const handleCallHelpline = () => {
    Linking.openURL('tel:1930');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Settings</Text>

          <TouchableOpacity style={styles.item} onPress={() => {}}>
            <View style={styles.itemLeft}>
              <Ionicons name="notifications" size={24} color={Colors.primaryBlue} />
              <Text style={styles.itemText}>Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={() => {}}>
            <View style={styles.itemLeft}>
              <Ionicons name="language" size={24} color={Colors.primaryBlue} />
              <Text style={styles.itemText}>Language</Text>
            </View>
            <View style={styles.itemRight}>
              <Text style={styles.itemValue}>English</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy & Security</Text>

          <TouchableOpacity style={styles.item} onPress={() => {}}>
            <View style={styles.itemLeft}>
              <Ionicons name="shield-checkmark" size={24} color={Colors.safeGreen} />
              <View>
                <Text style={styles.itemText}>Message Protection</Text>
                <Text style={styles.itemSubtext}>Optional SMS scanning</Text>
              </View>
            </View>
            <View style={[styles.toggle, styles.toggleOff]}>
              <Text style={styles.toggleText}>OFF</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={() => {}}>
            <View style={styles.itemLeft}>
              <Ionicons name="document-text" size={24} color={Colors.primaryBlue} />
              <Text style={styles.itemText}>Privacy Policy</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support & Help</Text>

          <TouchableOpacity style={styles.item} onPress={handleCallHelpline}>
            <View style={styles.itemLeft}>
              <Ionicons name="call" size={24} color={Colors.warningOrange} />
              <View>
                <Text style={styles.itemText}>Cybercrime Helpline</Text>
                <Text style={styles.itemSubtext}>24x7 Support - 1930</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={handleReportCyberCrime}>
            <View style={styles.itemLeft}>
              <Ionicons name="globe" size={24} color={Colors.accent} />
              <View>
                <Text style={styles.itemText}>Report Cybercrime</Text>
                <Text style={styles.itemSubtext}>cybercrime.gov.in</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={() => {}}>
            <View style={styles.itemLeft}>
              <Ionicons name="help-circle" size={24} color={Colors.primaryBlue} />
              <Text style={styles.itemText}>Help & FAQ</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>

          <View style={styles.item}>
            <View style={styles.itemLeft}>
              <Ionicons name="information-circle" size={24} color={Colors.gray} />
              <Text style={styles.itemText}>App Version</Text>
            </View>
            <Text style={styles.itemValue}>1.0.0</Text>
          </View>

          <TouchableOpacity style={styles.item} onPress={handleResetOnboarding}>
            <View style={styles.itemLeft}>
              <Ionicons name="refresh" size={24} color={Colors.warningOrange} />
              <Text style={styles.itemText}>Reset Onboarding</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with care for your safety</Text>
          <Text style={styles.footerSubtext}>© 2026 Cyber Scam Alert</Text>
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemText: {
    fontSize: 16,
    color: Colors.darkText,
    marginLeft: 16,
    fontWeight: '500',
  },
  itemSubtext: {
    fontSize: 13,
    color: Colors.gray,
    marginLeft: 16,
    marginTop: 2,
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemValue: {
    fontSize: 14,
    color: Colors.gray,
    marginRight: 8,
  },
  toggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  toggleOff: {
    backgroundColor: Colors.gray + '20',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.gray,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  footerText: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: Colors.gray,
  },
});
