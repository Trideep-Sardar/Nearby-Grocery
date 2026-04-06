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

type Nav = NativeStackNavigationProp<RootStackParamList, 'CustomerTabs'>;

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { currentUser, logout } = useAuthStore();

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

  const menuItems = [
    { icon: '📦', label: 'My Orders', onPress: () => navigation.navigate('OrderDetail', { orderId: '' }) },
    { icon: '📍', label: 'Saved Addresses', onPress: () => {} },
    { icon: '💳', label: 'Payment Methods', onPress: () => {} },
    { icon: '🔔', label: 'Notifications', onPress: () => {} },
    { icon: '❓', label: 'Help & Support', onPress: () => {} },
    { icon: 'ℹ️', label: 'About Nearby Grocery', onPress: () => {} },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{currentUser?.name?.charAt(0) ?? 'U'}</Text>
          </View>
          <Text style={styles.name}>{currentUser?.name}</Text>
          <Text style={styles.phone}>📞 {currentUser?.phone}</Text>
          {currentUser?.email && (
            <Text style={styles.email}>{currentUser.email}</Text>
          )}
          {/* TODO (Backend): Allow user to edit profile via Firebase / Supabase */}
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Menu */}
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.logoutSection}>
          <Button
            label="Logout"
            onPress={handleLogout}
            variant="danger"
            fullWidth
          />
        </View>

        <Text style={styles.version}>Nearby Grocery v1.0.0 — MVP</Text>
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
  avatarSection: {
    backgroundColor: COLORS.white, alignItems: 'center',
    padding: SPACING.xl, marginBottom: SPACING.md,
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  avatarText: { color: COLORS.white, fontSize: FONTS.sizes.xxl, fontWeight: '800' },
  name: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.textPrimary },
  phone: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 4 },
  email: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginTop: 2 },
  editBtn: {
    marginTop: SPACING.md, borderWidth: 1,
    borderColor: COLORS.primary, borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.lg, paddingVertical: SPACING.xs,
  },
  editText: { color: COLORS.primary, fontWeight: '600', fontSize: FONTS.sizes.sm },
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
