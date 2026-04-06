import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, SectionList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';
import { ProductCard } from '../../components/common';
import { useCartStore } from '../../store';
import { mockShops, mockProducts, categories } from '../../data';

type Nav = NativeStackNavigationProp<RootStackParamList, 'ShopDetail'>;
type Route = RouteProp<RootStackParamList, 'ShopDetail'>;

export const ShopDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { shopId } = route.params;
  const { totalItems, subtotal, shopId: cartShopId } = useCartStore();

  const shop = mockShops.find((s) => s.id === shopId);
  const products = mockProducts.filter((p) => p.shopId === shopId);

  const [selectedCat, setSelectedCat] = useState<string | null>(null);

  if (!shop) return null;

  const shopCategories = categories.filter((c) => shop.categories.includes(c.id));

  const filteredProducts = selectedCat
    ? products.filter((p) => p.categoryId === selectedCat)
    : products;

  const cartCount = cartShopId === shopId ? totalItems() : 0;
  const cartTotal = cartShopId === shopId ? subtotal() : 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{shop.name}</Text>
        {cartCount > 0 && (
          <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
            <Text style={styles.cartIcon}>🛒 {cartCount}</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Shop info banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerEmoji}>🏪</Text>
          <View style={styles.bannerInfo}>
            <View style={styles.ratingRow}>
              <Text style={styles.rating}>⭐ {shop.rating}</Text>
              <Text style={styles.reviews}>({shop.reviewCount} reviews)</Text>
              <View style={[styles.statusDot, { backgroundColor: shop.isOpen ? COLORS.success : COLORS.grey }]} />
              <Text style={{ color: shop.isOpen ? COLORS.success : COLORS.grey, fontWeight: '600', fontSize: FONTS.sizes.sm }}>
                {shop.isOpen ? 'Open' : 'Closed'}
              </Text>
            </View>
            <Text style={styles.address}>📍 {shop.address}</Text>
            <Text style={styles.hours}>⏰ {shop.openTime} – {shop.closeTime}</Text>
            <Text style={styles.distance}>📏 {shop.distance} km away</Text>
          </View>
        </View>

        {/* Delivery info */}
        <View style={styles.deliveryBar}>
          <View style={styles.deliveryItem}>
            <Text style={styles.deliveryLabel}>Min Order</Text>
            <Text style={styles.deliveryValue}>₹{shop.minimumOrderAmount}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.deliveryItem}>
            <Text style={styles.deliveryLabel}>Platform Fee</Text>
            <Text style={styles.deliveryValue}>₹{shop.platformFee}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.deliveryItem}>
            <Text style={styles.deliveryLabel}>Delivery</Text>
            <Text style={[styles.deliveryValue, { color: shop.deliveryAvailable ? COLORS.primary : COLORS.danger }]}>
              {shop.deliveryAvailable ? '✓ Available' : '✗ Pickup Only'}
            </Text>
          </View>
        </View>

        {/* Category filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          <TouchableOpacity
            style={[styles.catChip, !selectedCat && styles.catChipActive]}
            onPress={() => setSelectedCat(null)}
          >
            <Text style={[styles.catChipText, !selectedCat && styles.catChipTextActive]}>All</Text>
          </TouchableOpacity>
          {shopCategories.map((c) => (
            <TouchableOpacity
              key={c.id}
              style={[styles.catChip, selectedCat === c.id && styles.catChipActive]}
              onPress={() => setSelectedCat(selectedCat === c.id ? null : c.id)}
            >
              <Text style={styles.catEmoji}>{c.icon}</Text>
              <Text style={[styles.catChipText, selectedCat === c.id && styles.catChipTextActive]}>
                {c.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Product list */}
        <View style={styles.products}>
          {filteredProducts.length === 0 ? (
            <Text style={styles.emptyText}>No products in this category.</Text>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                shopId={shop.id}
                shopName={shop.name}
              />
            ))
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating cart bar */}
      {cartCount > 0 && (
        <View style={styles.floatingBar}>
          <View>
            <Text style={styles.floatingCount}>{cartCount} items</Text>
            <Text style={styles.floatingTotal}>₹{cartTotal}</Text>
          </View>
          <TouchableOpacity
            style={styles.viewCartBtn}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.viewCartText}>View Cart →</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightGrey },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: { padding: SPACING.xs },
  backText: { fontSize: 22, color: COLORS.primary, fontWeight: '700' },
  headerTitle: { flex: 1, fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.textPrimary },
  cartIcon: { fontSize: FONTS.sizes.md, fontWeight: '700', color: COLORS.primary },
  banner: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    flexDirection: 'row',
    gap: SPACING.md,
  },
  bannerEmoji: { fontSize: 52 },
  bannerInfo: { flex: 1, gap: 3 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs, marginBottom: 2 },
  rating: { fontWeight: '700', color: COLORS.secondary, fontSize: FONTS.sizes.sm },
  reviews: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  address: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  hours: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  distance: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  deliveryBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.accent,
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
  },
  deliveryItem: { flex: 1, alignItems: 'center' },
  deliveryLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginBottom: 2 },
  deliveryValue: { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.textPrimary },
  divider: { width: 1, backgroundColor: COLORS.border },
  catScroll: { paddingLeft: SPACING.lg, marginBottom: SPACING.sm },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    marginRight: SPACING.sm,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  catChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  catEmoji: { fontSize: 14, marginRight: 4 },
  catChipText: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textPrimary },
  catChipTextActive: { color: COLORS.white },
  products: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.sm },
  emptyText: { textAlign: 'center', color: COLORS.textMuted, marginTop: SPACING.xxl },
  floatingBar: {
    marginLeft: SPACING.lg,
    marginRight: SPACING.lg,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    paddingHorizontal: SPACING.lg,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  floatingCount: { color: 'rgba(255,255,255,0.8)', fontSize: FONTS.sizes.xs },
  floatingTotal: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sizes.md },
  viewCartBtn: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  viewCartText: { color: COLORS.primary, fontWeight: '700', fontSize: FONTS.sizes.sm },
});
