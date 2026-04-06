import React from 'react';
import {
  View, Text, StyleSheet,
  ScrollView, StatusBar, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from '../../constants';
import { useAuthStore, useOrderStore } from '../../store';
import { mockShops } from '../../data';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OwnerTabs'>;

export const OwnerDashboardScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { currentUser } = useAuthStore();
  const { getOrdersByShop } = useOrderStore();

  const shop = mockShops.find((s) => s.ownerId === currentUser?.id);
  const orders = shop ? getOrdersByShop(shop.id) : [];

  const pending = orders.filter((o) => o.status === 'pending').length;
  const confirmed = orders.filter((o) => ['confirmed', 'preparing', 'ready'].includes(o.status)).length;
  const completed = orders.filter((o) => ['picked_up', 'delivered'].includes(o.status)).length;
  const totalRevenue = orders
    .filter((o) => ['picked_up', 'delivered'].includes(o.status))
    .reduce((sum, o) => sum + o.subtotal, 0);

  const stats = [
    { label: 'New Orders', value: pending, color: '#FF8F00', icon: '🆕' },
    { label: 'In Progress', value: confirmed, color: '#1565C0', icon: '⏳' },
    { label: 'Completed', value: completed, color: '#2E7D32', icon: '✅' },
    { label: 'Revenue (₹)', value: totalRevenue, color: COLORS.primary, icon: '💰' },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>🏪 {shop?.name ?? 'Your Shop'}</Text>
          <Text style={styles.welcome}>Welcome back, {currentUser?.name?.split(' ')[0]}!</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: shop?.isOpen ? COLORS.success : COLORS.grey }]}>
          <Text style={styles.statusBadgeText}>{shop?.isOpen ? 'Open' : 'Closed'}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <View key={stat.label} style={[styles.statCard, { borderTopColor: stat.color }]}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Pending alert */}
        {pending > 0 && (
          <TouchableOpacity
            style={styles.pendingAlert}
            onPress={() => navigation.navigate('IncomingOrders' as any)}
          >
            <Text style={styles.pendingAlertText}>
              🔔 You have {pending} new order{pending > 1 ? 's' : ''} waiting for confirmation!
            </Text>
            <Text style={styles.pendingAlertAction}>View →</Text>
          </TouchableOpacity>
        )}

        {/* Recent orders */}
        <Text style={styles.sectionTitle}>Recent Orders</Text>
        {recentOrders.length === 0 ? (
          <Text style={styles.emptyText}>No orders yet. Share your store link to get started!</Text>
        ) : (
          recentOrders.map((order) => {
            const statusColor = ORDER_STATUS_COLORS[order.status] ?? COLORS.grey;
            return (
              <TouchableOpacity
                key={order.id}
                style={styles.orderRow}
                onPress={() => navigation.navigate('OwnerOrderDetail', { orderId: order.id })}
                activeOpacity={0.8}
              >
                <View>
                  <Text style={styles.orderTitle}>Order #{order.id.slice(-6).toUpperCase()}</Text>
                  <Text style={styles.orderMeta}>
                    {order.items.length} items · {order.fulfillmentType === 'pickup' ? '📦 Pickup' : '🛵 Delivery'}
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.orderTotal}>₹{order.total}</Text>
                  <View style={[styles.statusTag, { backgroundColor: statusColor + '20' }]}>
                    <Text style={[styles.statusTagText, { color: statusColor }]}>
                      {ORDER_STATUS_LABELS[order.status]}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightGrey },
  header: {
    backgroundColor: COLORS.primary, padding: SPACING.lg,
    paddingTop: SPACING.xl, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'flex-start',
  },
  greeting: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.white },
  welcome: { fontSize: FONTS.sizes.sm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  statusBadge: {
    borderRadius: BORDER_RADIUS.full, paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
  },
  statusBadgeText: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sizes.sm },
  statsGrid: {
    flexDirection: 'row', flexWrap: 'wrap', padding: SPACING.md, gap: SPACING.sm,
  },
  statCard: {
    width: '47%', backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md, padding: SPACING.md,
    borderTopWidth: 3, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 3, elevation: 1,
  },
  statIcon: { fontSize: 24, marginBottom: SPACING.xs },
  statValue: { fontSize: FONTS.sizes.xxl, fontWeight: '800' },
  statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center', marginTop: 2 },
  pendingAlert: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#FFF3E0', marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md, padding: SPACING.md,
    borderLeftWidth: 3, borderLeftColor: COLORS.secondary, marginBottom: SPACING.md,
  },
  pendingAlertText: { flex: 1, fontSize: FONTS.sizes.sm, color: '#6D4C00', lineHeight: 20 },
  pendingAlertAction: { fontSize: FONTS.sizes.sm, color: COLORS.secondary, fontWeight: '700' },
  sectionTitle: {
    fontSize: FONTS.sizes.lg, fontWeight: '700',
    color: COLORS.textPrimary, marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm, marginTop: SPACING.xs,
  },
  orderRow: {
    backgroundColor: COLORS.white, marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm, borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border,
  },
  orderTitle: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary },
  orderMeta: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 2 },
  orderTotal: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.primary },
  statusTag: {
    borderRadius: BORDER_RADIUS.full, paddingHorizontal: SPACING.xs,
    paddingVertical: 2, marginTop: 4,
  },
  statusTagText: { fontSize: FONTS.sizes.xs, fontWeight: '700' },
  emptyText: {
    textAlign: 'center', color: COLORS.textMuted,
    marginHorizontal: SPACING.xl, marginTop: SPACING.xl, lineHeight: 22,
  },
});
