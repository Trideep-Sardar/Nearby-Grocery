import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Shop } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';

interface ShopCardProps {
  shop: Shop;
  onPress: () => void;
}

export const ShopCard: React.FC<ShopCardProps> = ({ shop, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {/* Shop header / image placeholder */}
      <View style={styles.imageBg}>
        <Text style={styles.emoji}>🏪</Text>
        {shop.isOpen ? (
          <View style={styles.openBadge}>
            <Text style={styles.openBadgeText}>Open</Text>
          </View>
        ) : (
          <View style={[styles.openBadge, styles.closedBadge]}>
            <Text style={styles.openBadgeText}>Closed</Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{shop.name}</Text>
        <Text style={styles.area}>{shop.area} · {shop.distance} km away</Text>

        <View style={styles.row}>
          <Text style={styles.rating}>⭐ {shop.rating}</Text>
          <Text style={styles.reviews}>({shop.reviewCount})</Text>
          <View style={styles.dot} />
          {shop.deliveryAvailable ? (
            <Text style={styles.delivery}>🛵 Delivery</Text>
          ) : (
            <Text style={styles.pickupOnly}>📦 Pickup only</Text>
          )}
        </View>

        <Text style={styles.hours}>
          ⏰ {shop.openTime} – {shop.closeTime}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  imageBg: {
    backgroundColor: COLORS.accent,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  emoji: { fontSize: 44 },
  openBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.success,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  closedBadge: { backgroundColor: COLORS.grey },
  openBadgeText: { color: COLORS.white, fontSize: FONTS.sizes.xs, fontWeight: '700' },
  info: { padding: SPACING.md },
  name: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  area: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  rating: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.secondary },
  reviews: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginLeft: 3 },
  dot: {
    width: 4, height: 4, borderRadius: 2,
    backgroundColor: COLORS.grey, marginHorizontal: SPACING.xs,
  },
  delivery: { fontSize: FONTS.sizes.sm, color: COLORS.primary },
  pickupOnly: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  hours: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
});
