import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import apiClient from '../../services/api';
import { API } from '../../constants/API';
import { Colors } from '../../constants/Colors';
import ScamCard from '../../components/ScamCard';
import Loading from '../../components/Loading';
import { Scam } from '../../types';

export default function HomeScreen() {
  const { data: scams, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['scams'],
    queryFn: async () => {
      const response = await apiClient.get<Scam[]>(API.SCAMS);
      return response.data;
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={scams}
        renderItem={({ item }) => <ScamCard scam={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            colors={[Colors.primaryBlue]}
            tintColor={Colors.primaryBlue}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Latest Scam Alerts</Text>
            <Text style={styles.headerSubtitle}>
              Stay informed about the latest cyber scams in your area
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No scams found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightBackground,
  },
  listContent: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 16,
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
  emptyContainer: {
    padding: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: Colors.gray,
  },
});
