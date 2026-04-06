import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Product } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';
import { useCartStore } from '../../store';

interface ProductCardProps {
  product: Product;
  shopId: string;
  shopName: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, shopId, shopName }) => {
  const { addItem, decrementItem, getItemQty } = useCartStore();
  const qty = getItemQty(product.id);

  return (
    <View style={[styles.card, !product.inStock && styles.outOfStock]}>
      <View style={styles.left}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>🛒</Text>
        </View>
      </View>

      <View style={styles.middle}>
        <View style={styles.nameRow}>
          {product.isPopular && (
            <View style={styles.popularBadge}>
              <Text style={styles.popularText}>Popular</Text>
            </View>
          )}
          <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        </View>
        {product.description ? (
          <Text style={styles.description} numberOfLines={1}>{product.description}</Text>
        ) : null}
        <Text style={styles.unit}>{product.unit}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
      </View>

      <View style={styles.right}>
        {!product.inStock ? (
          <Text style={styles.outText}>Out of{'\n'}Stock</Text>
        ) : qty === 0 ? (
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => addItem(product, shopId, shopName)}
            activeOpacity={0.8}
          >
            <Text style={styles.addBtnText}>+ ADD</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => decrementItem(product.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qty}>{qty}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => addItem(product, shopId, shopName)}
              activeOpacity={0.8}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  outOfStock: { opacity: 0.55 },
  left: { marginRight: SPACING.sm },
  iconBox: {
    width: 52, height: 52,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 26 },
  middle: { flex: 1, marginRight: SPACING.sm },
  nameRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4, marginBottom: 2 },
  popularBadge: {
    backgroundColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  popularText: { fontSize: 9, color: COLORS.white, fontWeight: '700' },
  name: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.textPrimary },
  description: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginBottom: 2 },
  unit: { fontSize: FONTS.sizes.xs, color: COLORS.textSecondary },
  price: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.primary, marginTop: 2 },
  right: { alignItems: 'center', minWidth: 72 },
  addBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  addBtnText: { color: COLORS.primary, fontWeight: '700', fontSize: FONTS.sizes.sm },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.sm,
    overflow: 'hidden',
  },
  qtyBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  qtyBtnText: { color: COLORS.white, fontSize: 18, fontWeight: '700' },
  qty: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sizes.md, paddingHorizontal: 6 },
  outText: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center' },
});
