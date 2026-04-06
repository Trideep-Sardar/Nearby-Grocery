import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, FlatList, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';
import { ShopCard } from '../../components/common';
import { useAuthStore, useCartStore } from '../../store';
import { mockShops, categories } from '../../data';

type Nav = NativeStackNavigationProp<RootStackParamList, 'CustomerTabs'>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { currentUser } = useAuthStore();
  const { totalItems, shopName } = useCartStore();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const cartCount = totalItems();

  const filteredShops = selectedCategory
    ? mockShops.filter((s) => s.categories.includes(selectedCategory))
    : mockShops;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>👋 Hello, {currentUser?.name?.split(' ')[0]}</Text>
          <Text style={styles.location}>📍 Bhopal — showing nearby stores</Text>
        </View>
        {cartCount > 0 && (
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.cartText}>🛒 {cartCount}</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search bar (static UI — backend TODO) */}
        {/* <TouchableOpacity style={styles.searchBar} activeOpacity={0.8}>
          <Text style={styles.searchPlaceholder}>🔍 Search items or stores…</Text> */}
        {/* TODO (Backend): Connect to Algolia / Firestore full-text search */}
        {/* </TouchableOpacity> */}

        {/* Categories */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.catChip,
                { backgroundColor: cat.color },
                selectedCategory === cat.id && styles.catChipActive,
              ]}
              onPress={() =>
                setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
              }
            >
              <Text style={styles.catIcon}>{cat.icon}</Text>
              <Text
                style={[
                  styles.catName,
                  selectedCategory === cat.id && styles.catNameActive,
                ]}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Shop listing */}
        <View style={styles.shopsHeader}>
          <Text style={styles.sectionTitle}>
            {selectedCategory
              ? `Shops with this category`
              : 'All Nearby Shops'}
          </Text>
          <Text style={styles.shopsCount}>{filteredShops.length} shops</Text>
        </View>

        <View style={styles.shopsList}>
          {filteredShops.length === 0 ? (
            <Text style={styles.emptyText}>No shops found for this category nearby.</Text>
          ) : (
            filteredShops.map((shop) => (
              <ShopCard
                key={shop.id}
                shop={shop}
                onPress={() => navigation.navigate('ShopDetail', { shopId: shop.id })}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* Floating cart bar */}
      {cartCount > 0 && shopName && (
        <View style={styles.floatingBar}>
          <Text style={styles.floatingText}>
            {cartCount} item{cartCount > 1 ? 's' : ''} · {shopName}
          </Text>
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
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: { fontSize: FONTS.sizes.lg, fontWeight: '700', color: COLORS.white },
  location: { fontSize: FONTS.sizes.sm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  cartBtn: {
    backgroundColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  cartText: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sizes.md },
  searchBar: {
    margin: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.full,
    padding: SPACING.md,
    paddingHorizontal: SPACING.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  searchPlaceholder: { color: COLORS.textMuted, fontSize: FONTS.sizes.md },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    marginTop: SPACING.xs,
  },
  catScroll: { paddingLeft: SPACING.lg, marginBottom: SPACING.md },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    marginRight: SPACING.sm,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  catChipActive: { borderColor: COLORS.primary },
  catIcon: { fontSize: 18, marginRight: 4 },
  catName: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.textPrimary },
  catNameActive: { color: COLORS.primary },
  shopsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: SPACING.lg,
  },
  shopsCount: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
  shopsList: { paddingHorizontal: SPACING.lg },
  emptyText: { textAlign: 'center', color: COLORS.textMuted, marginTop: SPACING.xxl },
  floatingBar: {
    margin: SPACING.lg,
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
  floatingText: { color: COLORS.white, fontWeight: '600', fontSize: FONTS.sizes.sm },
  viewCartBtn: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  viewCartText: { color: COLORS.primary, fontWeight: '700', fontSize: FONTS.sizes.sm },
});
