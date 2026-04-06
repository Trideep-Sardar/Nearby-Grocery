import React from 'react';
import {
  View, Text, StyleSheet,
  ScrollView, TouchableOpacity, Alert, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';
import { Button } from '../../components/common';
import { useAuthStore } from '../../store';
import { mockShops } from '../../data';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OwnerTabs'>;

export const OwnerProfileScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { currentUser, logout } = useAuthStore();
  const shop = mockShops.find((s) => s.ownerId === currentUser?.id);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          logout();
          navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <View style={styles.header}>
        <Text style={styles.title}>My Shop</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.shopCard}>
          <Text style={styles.shopEmoji}>🏪</Text>
          <Text style={styles.shopName}>{shop?.name ?? 'Your Shop'}</Text>
          <Text style={styles.ownerName}>{currentUser?.name}</Text>
          <Text style={styles.phone}>📞 {currentUser?.phone}</Text>
          {shop && (
            <>
              <Text style={styles.address}>📍 {shop.address}</Text>
              <Text style={styles.hours}>⏰ {shop.openTime} – {shop.closeTime}</Text>
              <View style={[styles.openBadge, { backgroundColor: shop.isOpen ? COLORS.success : COLORS.grey }]}>
                <Text style={styles.openBadgeText}>{shop.isOpen ? 'Open' : 'Closed'}</Text>
              </View>
            </>
          )}
          {/* TODO (Backend): Allow owner to toggle shop open/close status in Firestore */}
        </View>

        <View style={styles.menu}>
          {[
            { icon: '📊', label: 'View Analytics (Coming Soon)' },
            { icon: '🗂️', label: 'Manage Products (Coming Soon)' },
            { icon: '💳', label: 'Payout Settings (Coming Soon)' },
            { icon: '🔔', label: 'Notification Settings' },
            { icon: '❓', label: 'Help & Support' },
          ].map((item) => (
            <TouchableOpacity key={item.label} style={styles.menuItem} activeOpacity={0.7}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.logoutSection}>
          <Button label="Logout" onPress={handleLogout} variant="danger" fullWidth />
        </View>
        <Text style={styles.version}>Nearby Grocery — Shop Owner v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightGrey },
  header: {
    backgroundColor: COLORS.white, padding: SPACING.lg,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  title: { fontSize: FONTS.sizes.xxl, fontWeight: '800', color: COLORS.textPrimary },
  shopCard: {
    backgroundColor: COLORS.white, alignItems: 'center',
    padding: SPACING.xl, marginBottom: SPACING.md, gap: SPACING.xs,
  },
  shopEmoji: { fontSize: 64, marginBottom: SPACING.sm },
  shopName: { fontSize: FONTS.sizes.xl, fontWeight: '800', color: COLORS.primary },
  ownerName: { fontSize: FONTS.sizes.md, fontWeight: '600', color: COLORS.textPrimary },
  phone: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  address: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, textAlign: 'center' },
  hours: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  openBadge: {
    marginTop: SPACING.sm, borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.lg, paddingVertical: SPACING.xs,
  },
  openBadgeText: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sizes.sm },
  menu: {
    backgroundColor: COLORS.white, borderRadius: BORDER_RADIUS.lg,
    marginHorizontal: SPACING.lg, overflow: 'hidden',
    borderWidth: 1, borderColor: COLORS.border,
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: SPACING.md, paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  menuIcon: { fontSize: 20, marginRight: SPACING.md },
  menuLabel: { flex: 1, fontSize: FONTS.sizes.md, color: COLORS.textPrimary },
  menuArrow: { fontSize: 20, color: COLORS.textMuted },
  logoutSection: { margin: SPACING.lg },
  version: {
    textAlign: 'center', fontSize: FONTS.sizes.xs,
    color: COLORS.textMuted, marginBottom: SPACING.xxl,
  },
});
