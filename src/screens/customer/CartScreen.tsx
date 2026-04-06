import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, PICKUP_ENCOURAGE_THRESHOLD } from '../../constants';
import { Button } from '../../components/common';
import { useCartStore } from '../../store';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Cart'>;

export const CartScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { items, shopName, subtotal, incrementItem, decrementItem, removeItem, clearCart } = useCartStore();
  const total = subtotal();
  const platformFee = 5;

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>🛒</Text>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySubtitle}>Browse nearby shops and add items to your cart.</Text>
        <Button label="Browse Shops" onPress={() => navigation.goBack()} style={{ marginTop: SPACING.xl }} />
      </SafeAreaView>
    );
  }

  const handleClearCart = () => {
    Alert.alert('Clear Cart', 'Are you sure you want to remove all items?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Cart</Text>
        <TouchableOpacity onPress={handleClearCart}>
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Shop name tag */}
        <View style={styles.shopTag}>
          <Text style={styles.shopTagText}>🏪 {shopName}</Text>
        </View>

        {/* Pickup encourage note */}
        {total < PICKUP_ENCOURAGE_THRESHOLD && (
          <View style={styles.encourageBox}>
            <Text style={styles.encourageText}>
              💡 Your order is under ₹{PICKUP_ENCOURAGE_THRESHOLD}. We recommend choosing Pickup for faster service!
            </Text>
          </View>
        )}

        {/* Items */}
        {items.map((item) => (
          <View key={item.product.id} style={styles.itemRow}>
            <View style={styles.itemIcon}>
              <Text style={styles.itemEmoji}>🛒</Text>
            </View>
            <View style={styles.itemMid}>
              <Text style={styles.itemName}>{item.product.name}</Text>
              <Text style={styles.itemUnit}>{item.product.unit}</Text>
              <Text style={styles.itemPrice}>₹{item.product.price} × {item.quantity}</Text>
            </View>
            <View style={styles.itemRight}>
              <Text style={styles.itemTotal}>₹{item.product.price * item.quantity}</Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => decrementItem(item.product.id)}
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qty}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => incrementItem(item.product.id)}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* Bill summary */}
        <View style={styles.billBox}>
          <Text style={styles.billTitle}>Bill Summary</Text>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Subtotal</Text>
            <Text style={styles.billValue}>₹{total}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Platform Fee</Text>
            <Text style={styles.billValue}>₹{platformFee}</Text>
          </View>
          <View style={styles.billNote}>
            <Text style={styles.billNoteText}>
              * Delivery fee (if applicable) will be shown on checkout.
            </Text>
          </View>
          <View style={[styles.billRow, styles.billTotal]}>
            <Text style={styles.totalLabel}>Estimated Total</Text>
            <Text style={styles.totalValue}>₹{total + platformFee}</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Proceed button */}
      <View style={styles.footer}>
        <View style={styles.footerInfo}>
          <Text style={styles.footerItems}>{items.length} items</Text>
          <Text style={styles.footerTotal}>₹{total + platformFee}</Text>
        </View>
        <Button
          label="Proceed to Checkout"
          onPress={() => navigation.navigate('Checkout')}
          style={styles.checkoutBtn}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightGrey },
  emptyContainer: {
    flex: 1, backgroundColor: COLORS.white,
    alignItems: 'center', justifyContent: 'center', padding: SPACING.xxl,
  },
  emptyEmoji: { fontSize: 72, marginBottom: SPACING.md },
  emptyTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.xs },
  emptySubtitle: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, textAlign: 'center' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.white, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  back: { fontSize: 22, color: COLORS.primary, fontWeight: '700' },
  headerTitle: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.textPrimary },
  clearText: { color: COLORS.danger, fontSize: FONTS.sizes.sm, fontWeight: '600' },
  scroll: { padding: SPACING.lg },
  shopTag: {
    backgroundColor: COLORS.accent, borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
    alignSelf: 'flex-start', marginBottom: SPACING.md,
  },
  shopTagText: { color: COLORS.primary, fontWeight: '600', fontSize: FONTS.sizes.sm },
  encourageBox: {
    backgroundColor: '#FFF8E1', borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.md,
    borderLeftWidth: 3, borderLeftColor: COLORS.secondary,
  },
  encourageText: { fontSize: FONTS.sizes.sm, color: '#6D4C00', lineHeight: 20 },
  itemRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.sm,
    borderWidth: 1, borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  itemIcon: {
    width: 44, height: 44, borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center',
  },
  itemEmoji: { fontSize: 22 },
  itemMid: { flex: 1 },
  itemName: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.textPrimary },
  itemUnit: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
  itemPrice: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 2 },
  itemRight: { alignItems: 'flex-end', gap: SPACING.xs },
  itemTotal: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.primary },
  qtyRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.primary, borderRadius: BORDER_RADIUS.sm, overflow: 'hidden',
  },
  qtyBtn: { paddingHorizontal: 8, paddingVertical: 4 },
  qtyBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  qty: { color: COLORS.white, fontWeight: '700', paddingHorizontal: 6, fontSize: FONTS.sizes.sm },
  billBox: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg, marginTop: SPACING.md,
    borderWidth: 1, borderColor: COLORS.border,
  },
  billTitle: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.md },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs },
  billLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  billValue: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textPrimary },
  billNote: { marginVertical: SPACING.xs },
  billNoteText: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, fontStyle: 'italic' },
  billTotal: {
    marginTop: SPACING.sm, paddingTop: SPACING.sm,
    borderTopWidth: 1, borderTopColor: COLORS.border, marginBottom: 0,
  },
  totalLabel: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary },
  totalValue: { fontSize: FONTS.sizes.md, fontWeight: '800', color: COLORS.primary },
  footer: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderTopWidth: 1, borderTopColor: COLORS.border,
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
  },
  footerInfo: { flex: 1 },
  footerItems: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
  footerTotal: { fontSize: FONTS.sizes.lg, fontWeight: '800', color: COLORS.primary },
  checkoutBtn: { flex: 2 },
});
