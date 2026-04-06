import React, { useState } from 'react';
import {
  View, Text, StyleSheet,
  FlatList, TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, OrderStatus } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../../constants';
import { useAuthStore, useOrderStore } from '../../store';
import { mockShops } from '../../data';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OwnerTabs'>;

const FILTER_TABS: { label: string; statuses: OrderStatus[] | 'all' }[] = [
  { label: 'All', statuses: 'all' },
  { label: 'New', statuses: ['pending'] },
  { label: 'Active', statuses: ['confirmed', 'preparing', 'ready'] },
  { label: 'Done', statuses: ['picked_up', 'delivered', 'cancelled'] },
];

export const IncomingOrdersScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { currentUser } = useAuthStore();
  const { getOrdersByShop } = useOrderStore();

  const [activeTab, setActiveTab] = useState(0);

  const shop = mockShops.find((s) => s.ownerId === currentUser?.id);
  const allOrders = shop ? getOrdersByShop(shop.id) : [];

  const filter = FILTER_TABS[activeTab];
  const filteredOrders =
    filter.statuses === 'all'
      ? allOrders
      : allOrders.filter((o) => (filter.statuses as OrderStatus[]).includes(o.status));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <Text style={styles.title}>Incoming Orders</Text>
        <Text style={styles.subtitle}>{allOrders.length} total</Text>
      </View>

      {/* Filter tabs */}
      <View style={styles.tabsRow}>
        {FILTER_TABS.map((tab, index) => (
          <TouchableOpacity
            key={tab.label}
            style={[styles.tab, activeTab === index && styles.tabActive]}
            onPress={() => setActiveTab(index)}
          >
            <Text style={[styles.tabText, activeTab === index && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredOrders.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>📋</Text>
          <Text style={styles.emptyText}>No orders in this category.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const statusColor = ORDER_STATUS_COLORS[item.status] ?? COLORS.grey;
            return (
              <TouchableOpacity
                style={[styles.orderCard, item.status === 'pending' && styles.orderCardPending]}
                onPress={() => navigation.navigate('OwnerOrderDetail', { orderId: item.id })}
                activeOpacity={0.85}
              >
                <View style={styles.cardTop}>
                  <Text style={styles.orderId}>#{item.id.slice(-8).toUpperCase()}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
                    <Text style={[styles.statusText, { color: statusColor }]}>
                      {ORDER_STATUS_LABELS[item.status]}
                    </Text>
                  </View>
                </View>
                <Text style={styles.itemList}>
                  {item.items.map((i) => `${i.product.name} ×${i.quantity}`).join(', ')}
                </Text>
                <View style={styles.cardBottom}>
                  <Text style={styles.fulfillment}>
                    {item.fulfillmentType === 'pickup' ? '📦 Pickup' : '🛵 Delivery'}
                  </Text>
                  <Text style={styles.total}>₹{item.total}</Text>
                  <Text style={styles.time}>
                    {new Date(item.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightGrey },
  header: {
    backgroundColor: COLORS.white, padding: SPACING.lg,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  title: { fontSize: FONTS.sizes.xxl, fontWeight: '800', color: COLORS.textPrimary },
  subtitle: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginTop: 2 },
  tabsRow: {
    flexDirection: 'row', backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.lg, paddingBottom: SPACING.sm,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
    gap: SPACING.xs,
  },
  tab: {
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full, borderWidth: 1, borderColor: COLORS.border,
  },
  tabActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  tabText: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, fontWeight: '600' },
  tabTextActive: { color: COLORS.white },
  list: { padding: SPACING.lg },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.sm },
  emptyEmoji: { fontSize: 56 },
  emptyText: { fontSize: FONTS.sizes.md, color: COLORS.textMuted },
  orderCard: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.sm,
    borderWidth: 1, borderColor: COLORS.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 3, elevation: 1,
  },
  orderCardPending: {
    borderColor: COLORS.secondary,
    borderWidth: 2,
    shadowColor: COLORS.secondary,
    shadowOpacity: 0.15,
  },
  cardTop: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: SPACING.xs,
  },
  orderId: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary },
  statusBadge: { borderRadius: BORDER_RADIUS.full, paddingHorizontal: SPACING.sm, paddingVertical: 2 },
  statusText: { fontSize: FONTS.sizes.xs, fontWeight: '700' },
  itemList: {
    fontSize: FONTS.sizes.sm, color: COLORS.textSecondary,
    marginBottom: SPACING.sm, lineHeight: 18,
  },
  cardBottom: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  fulfillment: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, flex: 1 },
  total: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.primary },
  time: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
});
