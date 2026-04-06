import React from 'react';
import {
  View, Text, StyleSheet,
  ScrollView, TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../../constants';
import { useOrderStore } from '../../store';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OrderDetail'>;
type Route = RouteProp<RootStackParamList, 'OrderDetail'>;

const TRACKING_STEPS = ['pending', 'confirmed', 'preparing', 'ready', 'picked_up'];

export const OrderDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { orderId } = route.params;
  const { getOrderById } = useOrderStore();
  const order = getOrderById(orderId);

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.notFound}>Order not found.</Text>
      </SafeAreaView>
    );
  }

  const currentStepIndex = TRACKING_STEPS.indexOf(order.status);
  const statusColor = ORDER_STATUS_COLORS[order.status] ?? COLORS.grey;
  const statusLabel = ORDER_STATUS_LABELS[order.status] ?? order.status;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Status banner */}
        <View style={[styles.statusBanner, { backgroundColor: statusColor + '18' }]}>
          <Text style={[styles.statusLabel, { color: statusColor }]}>{statusLabel}</Text>
          <Text style={styles.orderId}>Order #{order.id.slice(-8).toUpperCase()}</Text>
          {order.estimatedPickupTime && (
            <Text style={styles.estimatedTime}>⏱ Ready in approx. {order.estimatedPickupTime}</Text>
          )}
        </View>

        {/* Tracking line */}
        {order.status !== 'cancelled' && (
          <View style={styles.trackingSection}>
            <Text style={styles.trackingTitle}>Order Progress</Text>
            {TRACKING_STEPS.map((step, index) => {
              const done = index <= currentStepIndex;
              const stepColor = done ? COLORS.primary : COLORS.border;
              return (
                <View key={step} style={styles.trackRow}>
                  <View style={styles.trackLeft}>
                    <View style={[styles.trackDot, { backgroundColor: stepColor }]}>
                      {done && <Text style={styles.trackCheck}>✓</Text>}
                    </View>
                    {index < TRACKING_STEPS.length - 1 && (
                      <View style={[styles.trackLine, { backgroundColor: stepColor }]} />
                    )}
                  </View>
                  <Text style={[styles.trackLabel, done && styles.trackLabelDone]}>
                    {ORDER_STATUS_LABELS[step]}
                  </Text>
                </View>
              );
            })}
          </View>
        )}

        {/* Shop & fulfillment */}
        <View style={styles.infoCard}>
          <Text style={styles.infoShop}>🏪 {order.shopName}</Text>
          <Text style={styles.infoFulfill}>
            {order.fulfillmentType === 'pickup' ? '📦 Pickup' : '🛵 Delivery'}
          </Text>
          <Text style={styles.infoDate}>
            Placed on {new Date(order.createdAt).toLocaleString('en-IN')}
          </Text>
        </View>

        {/* Items */}
        <Text style={styles.sectionTitle}>Items Ordered</Text>
        {order.items.map((item) => (
          <View key={item.product.id} style={styles.itemRow}>
            <Text style={styles.itemName}>{item.product.name} × {item.quantity}</Text>
            <Text style={styles.itemPrice}>₹{item.product.price * item.quantity}</Text>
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
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalValue}>₹{order.total}</Text>
          </View>
        </View>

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
    marginBottom: SPACING.md, alignItems: 'center', gap: SPACING.xs,
  },
  statusLabel: { fontSize: FONTS.sizes.xl, fontWeight: '800' },
  orderId: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, fontWeight: '600' },
  estimatedTime: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  trackingSection: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg, marginBottom: SPACING.md,
  },
  trackingTitle: {
    fontSize: FONTS.sizes.md, fontWeight: '700',
    color: COLORS.textPrimary, marginBottom: SPACING.md,
  },
  trackRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 0 },
  trackLeft: { alignItems: 'center', width: 30, marginRight: SPACING.md },
  trackDot: {
    width: 22, height: 22, borderRadius: 11,
    alignItems: 'center', justifyContent: 'center',
  },
  trackCheck: { color: COLORS.white, fontSize: 12, fontWeight: '800' },
  trackLine: { width: 2, height: 24, marginVertical: 1 },
  trackLabel: {
    fontSize: FONTS.sizes.sm, color: COLORS.textMuted,
    paddingTop: 3, lineHeight: 22,
  },
  trackLabelDone: { color: COLORS.primary, fontWeight: '600' },
  infoCard: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.md,
    gap: 3, borderWidth: 1, borderColor: COLORS.border,
  },
  infoShop: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary },
  infoFulfill: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  infoDate: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
  sectionTitle: {
    fontSize: FONTS.sizes.md, fontWeight: '700',
    color: COLORS.textPrimary, marginBottom: SPACING.sm,
  },
  itemRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.md, marginBottom: SPACING.xs,
    borderWidth: 1, borderColor: COLORS.border,
  },
  itemName: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, flex: 1 },
  itemPrice: { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.textPrimary },
  billBox: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg, marginTop: SPACING.sm,
    borderWidth: 1, borderColor: COLORS.border,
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
});
