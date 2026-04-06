import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Order } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../../constants';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onPress }) => {
  const statusColor = ORDER_STATUS_COLORS[order.status] ?? COLORS.grey;
  const statusLabel = ORDER_STATUS_LABELS[order.status] ?? order.status;
  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.header}>
        <Text style={styles.shopName}>{order.shopName}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '22' }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{statusLabel}</Text>
        </View>
      </View>

      <Text style={styles.items}>
        {order.items.map((i) => `${i.product.name} ×${i.quantity}`).join(', ')}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.total}>₹{order.total}</Text>
        <Text style={styles.date}>{formattedDate}</Text>
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>
            {order.fulfillmentType === 'pickup' ? '📦 Pickup' : '🛵 Delivery'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  shopName: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.textPrimary, flex: 1 },
  statusBadge: {
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    marginLeft: SPACING.xs,
  },
  statusText: { fontSize: FONTS.sizes.xs, fontWeight: '700' },
  items: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  total: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.primary },
  date: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, flex: 1 },
  typeBadge: {
    backgroundColor: COLORS.accent,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  typeText: { fontSize: FONTS.sizes.xs, color: COLORS.primary, fontWeight: '600' },
});
