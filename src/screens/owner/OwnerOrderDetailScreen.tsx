import React from 'react';
import {
  View, Text, StyleSheet,
  ScrollView, TouchableOpacity, Alert, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, OrderStatus } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../../constants';
import { Button } from '../../components/common';
import { useOrderStore } from '../../store';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OwnerOrderDetail'>;
type Route = RouteProp<RootStackParamList, 'OwnerOrderDetail'>;

// Allowed status transitions for the owner
const STATUS_ACTIONS: Record<OrderStatus, { label: string; nextStatus: OrderStatus; color?: string }[]> = {
  pending: [
    { label: '✅ Confirm Order', nextStatus: 'confirmed' },
    { label: '❌ Cancel Order', nextStatus: 'cancelled', color: COLORS.danger },
  ],
  confirmed: [{ label: '🍳 Start Preparing', nextStatus: 'preparing' }],
  preparing: [{ label: '📦 Mark as Ready', nextStatus: 'ready' }],
  ready: [{ label: '✓ Mark Picked Up / Delivered', nextStatus: 'picked_up' }],
  picked_up: [],
  delivered: [],
  cancelled: [],
};

export const OwnerOrderDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { orderId } = route.params;
  const { getOrderById, updateOrderStatus } = useOrderStore();
  const order = getOrderById(orderId);

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.notFound}>Order not found.</Text>
      </SafeAreaView>
    );
  }

  const statusColor = ORDER_STATUS_COLORS[order.status] ?? COLORS.grey;
  const statusLabel = ORDER_STATUS_LABELS[order.status] ?? order.status;
  const actions = STATUS_ACTIONS[order.status] ?? [];

  const handleAction = (nextStatus: OrderStatus, label: string) => {
    Alert.alert('Update Order', `Set order to "${ORDER_STATUS_LABELS[nextStatus]}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Yes, Update',
        onPress: () => {
          // TODO (Backend): PATCH order status in Firestore / Supabase and send FCM push to customer
          updateOrderStatus(order.id, nextStatus);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order #{order.id.slice(-8).toUpperCase()}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Status */}
        <View style={[styles.statusBanner, { backgroundColor: statusColor + '18' }]}>
          <Text style={[styles.statusLabel, { color: statusColor }]}>{statusLabel}</Text>
          <Text style={styles.statusTime}>
            Updated: {new Date(order.updatedAt).toLocaleString('en-IN')}
          </Text>
        </View>

        {/* Order info */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Fulfillment</Text>
            <Text style={styles.infoVal}>
              {order.fulfillmentType === 'pickup' ? '📦 Pickup' : '🛵 Delivery'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Placed At</Text>
            <Text style={styles.infoVal}>{new Date(order.createdAt).toLocaleString('en-IN')}</Text>
          </View>
          {order.note && (
            <View style={styles.infoRow}>
              <Text style={styles.infoKey}>Note</Text>
              <Text style={styles.infoVal}>{order.note}</Text>
            </View>
          )}
        </View>

        {/* Items */}
        <Text style={styles.sectionTitle}>Items ({order.items.length})</Text>
        {order.items.map((item) => (
          <View key={item.product.id} style={styles.itemRow}>
            <View style={styles.itemIconBox}>
              <Text style={styles.itemIcon}>🛒</Text>
            </View>
            <View style={styles.itemMid}>
              <Text style={styles.itemName}>{item.product.name}</Text>
              <Text style={styles.itemUnit}>{item.product.unit} × {item.quantity}</Text>
            </View>
            <Text style={styles.itemTotal}>₹{item.product.price * item.quantity}</Text>
          </View>
        ))}

        {/* Bill */}
        <View style={styles.billBox}>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Subtotal</Text>
            <Text style={styles.billValue}>₹{order.subtotal}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Platform Fee</Text>
            <Text style={styles.billValue}>₹{order.platformFee}</Text>
          </View>
          {order.deliveryFee !== undefined && (
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery Fee</Text>
              <Text style={styles.billValue}>₹{order.deliveryFee}</Text>
            </View>
          )}
          <View style={[styles.billRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{order.total}</Text>
          </View>
        </View>

        {/* Actions */}
        {actions.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Update Order Status</Text>
            {actions.map((action) => (
              <Button
                key={action.nextStatus}
                label={action.label}
                onPress={() => handleAction(action.nextStatus, action.label)}
                fullWidth
                style={{ marginBottom: SPACING.sm, backgroundColor: action.color }}
                variant={action.color ? 'danger' : 'primary'}
              />
            ))}
          </>
        )}

        {(order.status === 'picked_up' || order.status === 'delivered') && (
          <View style={styles.completedBanner}>
            <Text style={styles.completedText}>🎉 Order completed! Thank you.</Text>
          </View>
        )}

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightGrey },
  notFound: { textAlign: 'center', marginTop: 100, color: COLORS.textMuted },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.white, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  back: { fontSize: 22, color: COLORS.primary, fontWeight: '700' },
  headerTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.textPrimary },
  scroll: { padding: SPACING.lg },
  statusBanner: {
    borderRadius: BORDER_RADIUS.lg, padding: SPACING.lg,
    alignItems: 'center', marginBottom: SPACING.md, gap: SPACING.xs,
  },
  statusLabel: { fontSize: FONTS.sizes.xl, fontWeight: '800' },
  statusTime: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
  infoCard: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, borderWidth: 1, borderColor: COLORS.border,
    marginBottom: SPACING.md, gap: SPACING.xs,
  },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoKey: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  infoVal: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textPrimary, flex: 1, textAlign: 'right' },
  sectionTitle: {
    fontSize: FONTS.sizes.md, fontWeight: '700',
    color: COLORS.textPrimary, marginBottom: SPACING.sm, marginTop: SPACING.xs,
  },
  itemRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.md, marginBottom: SPACING.xs,
    borderWidth: 1, borderColor: COLORS.border, gap: SPACING.sm,
  },
  itemIconBox: {
    width: 40, height: 40, borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center',
  },
  itemIcon: { fontSize: 20 },
  itemMid: { flex: 1 },
  itemName: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textPrimary },
  itemUnit: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
  itemTotal: { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.primary },
  billBox: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs },
  billLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  billValue: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textPrimary },
  totalRow: {
    marginTop: SPACING.xs, paddingTop: SPACING.sm,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  totalLabel: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary },
  totalValue: { fontSize: FONTS.sizes.md, fontWeight: '800', color: COLORS.primary },
  completedBanner: {
    backgroundColor: '#E8F5E9', borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg, alignItems: 'center', marginTop: SPACING.md,
  },
  completedText: { fontSize: FONTS.sizes.md, color: COLORS.success, fontWeight: '700' },
});
