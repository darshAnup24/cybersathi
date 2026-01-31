import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import Button from '../components/Button';
import { Ionicons } from '@expo/vector-icons';

const ONBOARDING_KEY = '@onboarding_completed';

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    try {
      const completed = await AsyncStorage.getItem(ONBOARDING_KEY);
      if (completed === 'true') {
        router.replace('/(tabs)');
      } else {
        setIsChecking(false);
      }
    } catch (error) {
      console.error('Error checking onboarding:', error);
      setIsChecking(false);
    }
  };

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Error saving onboarding:', error);
    }
  };

  if (isChecking) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const renderWelcome = () => (
    <View style={styles.content}>
      <View style={styles.iconContainer}>
        <Ionicons name="shield-checkmark" size={80} color={Colors.primaryBlue} />
      </View>
      <Text style={styles.title}>Welcome to Cyber Scam Alert</Text>
      <Text style={styles.subtitle}>
        Learn about cyber scams safely, in your language. Stay protected from online fraud.
      </Text>
      <View style={styles.features}>
        <FeatureItem icon="warning" text="Learn about latest scams" />
        <FeatureItem icon="search" text="Check suspicious messages" />
        <FeatureItem icon="share-social" text="Share warnings with family" />
        <FeatureItem icon="lock-closed" text="Your privacy is protected" />
      </View>
    </View>
  );

  const renderPrivacy = () => (
    <View style={styles.content}>
      <View style={styles.iconContainer}>
        <Ionicons name="lock-closed" size={80} color={Colors.safeGreen} />
      </View>
      <Text style={styles.title}>Your Privacy Matters</Text>
      <Text style={styles.subtitle}>
        We are committed to protecting your privacy and data.
      </Text>
      <View style={styles.privacyPoints}>
        <PrivacyPoint 
          icon="eye-off" 
          title="No Silent Reading" 
          description="We don't read your messages without permission"
        />
        <PrivacyPoint 
          icon="hand-right" 
          title="You're In Control" 
          description="You choose what to analyze"
        />
        <PrivacyPoint 
          icon="trash" 
          title="No Data Storage" 
          description="Nothing is stored without your permission"
        />
        <PrivacyPoint 
          icon="eye" 
          title="Full Transparency" 
          description="Clear about how we work"
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {step === 0 ? renderWelcome() : renderPrivacy()}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          <View style={[styles.dot, step === 0 && styles.activeDot]} />
          <View style={[styles.dot, step === 1 && styles.activeDot]} />
        </View>

        {step === 0 ? (
          <Button 
            title="Continue" 
            onPress={() => setStep(1)}
            style={styles.button}
          />
        ) : (
          <Button 
            title="Get Started" 
            onPress={completeOnboarding}
            style={styles.button}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

function FeatureItem({ icon, text }: { icon: any; text: string }) {
  return (
    <View style={styles.featureItem}>
      <Ionicons name={icon} size={24} color={Colors.primaryBlue} />
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

function PrivacyPoint({ icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <View style={styles.privacyPoint}>
      <View style={styles.privacyIcon}>
        <Ionicons name={icon} size={28} color={Colors.safeGreen} />
      </View>
      <View style={styles.privacyTextContainer}>
        <Text style={styles.privacyTitle}>{title}</Text>
        <Text style={styles.privacyDescription}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightBackground,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120,
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
  },
  iconContainer: {
    marginTop: 40,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.darkText,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  features: {
    width: '100%',
    marginTop: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    color: Colors.darkText,
    marginLeft: 16,
    fontWeight: '500',
  },
  privacyPoints: {
    width: '100%',
    marginTop: 16,
  },
  privacyPoint: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  privacyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.lightBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  privacyTextContainer: {
    flex: 1,
  },
  privacyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 4,
  },
  privacyDescription: {
    fontSize: 14,
    color: Colors.gray,
    lineHeight: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: Colors.primaryBlue,
    width: 24,
  },
  button: {
    width: '100%',
  },
});
