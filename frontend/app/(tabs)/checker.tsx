import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useMutation } from '@tanstack/react-query';
import apiClient from '../../services/api';
import { API } from '../../constants/API';
import { Colors } from '../../constants/Colors';
import Button from '../../components/Button';
import { MessageAnalysis } from '../../types';
import { useRouter } from 'expo-router';

export default function CheckerScreen() {
  const [message, setMessage] = useState('');
  const [analysis, setAnalysis] = useState<MessageAnalysis | null>(null);
  const router = useRouter();

  const analyzeMutation = useMutation({
    mutationFn: async (text: string) => {
      const response = await apiClient.post<MessageAnalysis>(API.ANALYZE_MESSAGE, {
        text,
        language: 'en',
      });
      return response.data;
    },
    onSuccess: (data) => {
      setAnalysis(data);
    },
    onError: (error) => {
      Alert.alert('Error', 'Failed to analyze message. Please try again.');
      console.error('Analysis error:', error);
    },
  });

  const handleAnalyze = () => {
    if (!message.trim()) {
      Alert.alert('Empty Message', 'Please paste a message to analyze');
      return;
    }
    setAnalysis(null);
    analyzeMutation.mutate(message);
  };

  const handleClear = () => {
    setMessage('');
    setAnalysis(null);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high':
        return Colors.highRisk;
      case 'suspicious':
        return Colors.mediumRisk;
      default:
        return Colors.lowRisk;
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'high':
        return 'alert-circle';
      case 'suspicious':
        return 'warning';
      default:
        return 'checkmark-circle';
    }
  };

  const getRiskLabel = (level: string) => {
    switch (level) {
      case 'high':
        return 'High Risk Scam';
      case 'suspicious':
        return 'Suspicious';
      default:
        return 'Low Risk';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            <View style={styles.infoBox}>
              <Ionicons name="information-circle" size={24} color={Colors.primaryBlue} />
              <Text style={styles.infoText}>
                Paste a suspicious message below to check if it's a scam
              </Text>
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={message}
                onChangeText={setMessage}
                placeholder="Paste suspicious message here..."
                placeholderTextColor={Colors.gray}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.buttonRow}>
              <Button
                title="Clear"
                variant="secondary"
                onPress={handleClear}
                style={styles.clearButton}
                disabled={!message && !analysis}
              />
              <Button
                title={analyzeMutation.isPending ? 'Analyzing...' : 'Analyze'}
                onPress={handleAnalyze}
                style={styles.analyzeButton}
                disabled={analyzeMutation.isPending || !message.trim()}
              />
            </View>

            {analysis && (
              <View style={styles.resultContainer}>
                <View style={[styles.riskBadge, { backgroundColor: getRiskColor(analysis.risk_level) }]}>
                  <Ionicons
                    name={getRiskIcon(analysis.risk_level)}
                    size={32}
                    color={Colors.white}
                  />
                  <Text style={styles.riskLevel}>{getRiskLabel(analysis.risk_level)}</Text>
                </View>

                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Analysis</Text>
                  <Text style={styles.explanation}>{analysis.explanation}</Text>
                </View>

                {analysis.red_flags && analysis.red_flags.length > 0 && (
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Red Flags</Text>
                    {analysis.red_flags.map((flag, index) => (
                      <View key={index} style={styles.flagItem}>
                        <Ionicons name="flag" size={20} color={Colors.alertRed} />
                        <View style={styles.flagContent}>
                          <Text style={styles.flagTitle}>{flag.flag}</Text>
                          <Text style={styles.flagDescription}>{flag.description}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}

                {analysis.recommendations && analysis.recommendations.length > 0 && (
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>What To Do</Text>
                    {analysis.recommendations.map((rec, index) => (
                      <View key={index} style={styles.recommendationItem}>
                        <Ionicons name="checkmark-circle" size={20} color={Colors.safeGreen} />
                        <Text style={styles.recommendationText}>{rec}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightBackground,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 16,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.primaryBlue,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: Colors.darkText,
    marginLeft: 12,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.darkText,
    minHeight: 150,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  clearButton: {
    flex: 1,
    marginRight: 8,
  },
  analyzeButton: {
    flex: 2,
    marginLeft: 8,
  },
  resultContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
  },
  riskBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  riskLevel: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    marginLeft: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.darkText,
    marginBottom: 12,
  },
  explanation: {
    fontSize: 16,
    color: Colors.darkText,
    lineHeight: 24,
  },
  flagItem: {
    flexDirection: 'row',
    backgroundColor: Colors.lightBackground,
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  flagContent: {
    flex: 1,
    marginLeft: 12,
  },
  flagTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 4,
  },
  flagDescription: {
    fontSize: 14,
    color: Colors.gray,
    lineHeight: 20,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  recommendationText: {
    flex: 1,
    fontSize: 15,
    color: Colors.darkText,
    marginLeft: 12,
    lineHeight: 22,
  },
});
