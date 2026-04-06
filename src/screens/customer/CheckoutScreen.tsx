import React, { useState } from 'react';
import {
  View, Text, StyleSheet,
  ScrollView, TouchableOpacity, StatusBar, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, FulfillmentType } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, PLATFORM_FEE, DELIVERY_NOTE, PICKUP_TAG } from '../../constants';
import { Button } from '../../components/common';
import { useCartStore, useAuthStore, useOrderStore } from '../../store';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Checkout'>;

export const CheckoutScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { currentUser } = useAuthStore();
  const { items, shopId, shopName, subtotal, clearCart } = useCartStore();
  const { placeOrder } = useOrderStore();

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('pickup');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const sub = subtotal();
  const deliveryFee = fulfillment === 'delivery' ? 30 : 0;
  const total = sub + PLATFORM_FEE + deliveryFee;

  const handlePlaceOrder = () => {
    if (!currentUser || !shopId || !shopName) return;
    setLoading(true);
    setTimeout(() => {
      // TODO (Backend): POST order to Firestore / Supabase, trigger push notification to shop owner
      const order = placeOrder({
        customerId: currentUser.id,
        shopId,
        shopName,
        items,
        subtotal: sub,
        fulfillmentType: fulfillment,
        note,
      });
      clearCart();
      setLoading(false);
      navigation.reset({
        index: 0,
        routes: [{ name: 'OrderSuccess', params: { orderId: order.id } }],
      });
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Fulfillment selector */}
        <Text style={styles.sectionLabel}>How would you like to receive your order?</Text>
        <View style={styles.fulfillmentRow}>
          {(['pickup', 'delivery'] as FulfillmentType[]).map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.fulfillCard, fulfillment === type && styles.fulfillCardActive]}
              onPress={() => setFulfillment(type)}
              activeOpacity={0.8}
            >
              <Text style={styles.fulfillIcon}>{type === 'pickup' ? '📦' : '🛵'}</Text>
              <Text style={[styles.fulfillLabel, fulfillment === type && styles.fulfillLabelActive]}>
                {type === 'pickup' ? 'Pickup' : 'Delivery'}
              </Text>
              {type === 'pickup' && (
                <View style={styles.recommendedBadge}>
                  <Text style={styles.recommendedText}>{PICKUP_TAG}</Text>
                </View>
              )}
              {type === 'delivery' && (
                <Text style={styles.extraFee}>+₹30</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {fulfillment === 'delivery' && (
          <View style={styles.deliveryNote}>
            <Text style={styles.deliveryNoteText}>ℹ️ {DELIVERY_NOTE}</Text>
          </View>
        )}

        {fulfillment === 'pickup' && (
          <View style={styles.pickupNote}>
            <Text style={styles.pickupNoteText}>
              ✅ You'll be notified when your order is ready. Please pick up from the store.
            </Text>
          </View>
        )}

        {/* Customer info */}
        <Text style={styles.sectionLabel}>Delivery / Pickup For</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoName}>{currentUser?.name}</Text>
          <Text style={styles.infoPhone}>📞 {currentUser?.phone}</Text>
          {currentUser?.address && (
            <Text style={styles.infoAddress}>📍 {currentUser.address}</Text>
          )}
          {/* TODO (Backend): Allow customer to select/add address */}
        </View>

        {/* Order summary */}
        <Text style={styles.sectionLabel}>Order Summary</Text>
        <View style={styles.billBox}>
          <Text style={styles.shopLabel}>🏪 {shopName}</Text>
          {items.map((item) => (
            <View key={item.product.id} style={styles.billRow}>
              <Text style={styles.billItem}>{item.product.name} × {item.quantity}</Text>
              <Text style={styles.billValue}>₹{item.product.price * item.quantity}</Text>
            </View>
          ))}
          <View style={styles.billDivider} />
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Subtotal</Text>
            <Text style={styles.billValue}>₹{sub}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Platform Fee</Text>
            <Text style={styles.billValue}>₹{PLATFORM_FEE}</Text>
          </View>
          {fulfillment === 'delivery' && (
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery Fee</Text>
              <Text style={styles.billValue}>₹{deliveryFee}</Text>
            </View>
          )}
          <View style={[styles.billRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{total}</Text>
          </View>
        </View>

        {/* Payment note */}
        <View style={styles.paymentNote}>
          <Text style={styles.paymentText}>
            💵 Payment: Cash on Pickup / Delivery
            {/* TODO (Backend): Integrate Razorpay / UPI payment gateway here */}
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Total Amount</Text>
          <Text style={styles.footerTotal}>₹{total}</Text>
        </View>
        <Button
          label="Place Order"
          onPress={handlePlaceOrder}
          loading={loading}
          style={styles.placeBtn}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightGrey },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.white, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  back: { fontSize: 22, color: COLORS.primary, fontWeight: '700' },
  headerTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.textPrimary },
  scroll: { padding: SPACING.lg },
  sectionLabel: {
    fontSize: FONTS.sizes.sm, fontWeight: '700',
    color: COLORS.textSecondary, marginBottom: SPACING.sm, marginTop: SPACING.md,
    textTransform: 'uppercase', letterSpacing: 0.5,
  },
  fulfillmentRow: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.sm },
  fulfillCard: {
    flex: 1, borderWidth: 1.5, borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md, padding: SPACING.md,
    alignItems: 'center', backgroundColor: COLORS.white, gap: SPACING.xs,
  },
  fulfillCardActive: { borderColor: COLORS.primary, backgroundColor: COLORS.accent },
  fulfillIcon: { fontSize: 28 },
  fulfillLabel: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textSecondary },
  fulfillLabelActive: { color: COLORS.primary },
  recommendedBadge: {
    backgroundColor: COLORS.primary, borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.xs, paddingVertical: 2,
  },
  recommendedText: { color: COLORS.white, fontSize: 9, fontWeight: '700' },
  extraFee: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
  deliveryNote: {
    backgroundColor: '#FFF3E0', borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.md,
    borderLeftWidth: 3, borderLeftColor: COLORS.secondary,
  },
  deliveryNoteText: { fontSize: FONTS.sizes.sm, color: '#6D4C00', lineHeight: 20 },
  pickupNote: {
    backgroundColor: '#E8F5E9', borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.md,
    borderLeftWidth: 3, borderLeftColor: COLORS.success,
  },
  pickupNoteText: { fontSize: FONTS.sizes.sm, color: '#1B5E20', lineHeight: 20 },
  infoCard: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, borderWidth: 1, borderColor: COLORS.border, gap: 3,
  },
  infoName: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary },
  infoPhone: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  infoAddress: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  billBox: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border,
  },
  shopLabel: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.primary, marginBottom: SPACING.sm },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs },
  billItem: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, flex: 1 },
  billLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  billValue: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textPrimary },
  billDivider: { borderTopWidth: 1, borderTopColor: COLORS.border, marginVertical: SPACING.sm },
  totalRow: {
    marginTop: SPACING.xs, paddingTop: SPACING.sm,
    borderTopWidth: 1.5, borderTopColor: COLORS.primary, marginBottom: 0,
  },
  totalLabel: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary },
  totalValue: { fontSize: FONTS.sizes.md, fontWeight: '800', color: COLORS.primary },
  paymentNote: {
    backgroundColor: COLORS.accent, borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, marginTop: SPACING.md,
  },
  paymentText: { fontSize: FONTS.sizes.sm, color: COLORS.primary, fontWeight: '600' },
  footer: {
    backgroundColor: COLORS.white, padding: SPACING.lg,
    borderTopWidth: 1, borderTopColor: COLORS.border,
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
  },
  footerLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
  footerTotal: { fontSize: FONTS.sizes.lg, fontWeight: '800', color: COLORS.primary },
  placeBtn: { flex: 2 },
});
