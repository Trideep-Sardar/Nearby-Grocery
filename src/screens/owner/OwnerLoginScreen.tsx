import React, { useState } from 'react';
import {
  View, Text, StyleSheet,
  ScrollView, TouchableOpacity, Alert, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';
import { Button, Input } from '../../components/common';
import { useAuthStore } from '../../store';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OwnerLogin'>;

export const OwnerLoginScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { loginAsOwner, error, clearError } = useAuthStore();

  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    clearError();
    if (!phone || !pin) {
      Alert.alert('Missing Fields', 'Please enter your phone and PIN.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      // TODO (Backend): Replace with Firebase Auth / Supabase phone OTP
      const success = loginAsOwner(phone.trim(), pin.trim());
      setLoading(false);
      if (success) {
        navigation.reset({ index: 0, routes: [{ name: 'OwnerTabs' }] });
      }
    }, 600);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.emoji}>🏪</Text>
        <Text style={styles.title}>Shop Owner Login</Text>
        <Text style={styles.subtitle}>Manage your store and incoming orders.</Text>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <Input
          label="Registered Mobile Number"
          placeholder="e.g. 9812345678"
          keyboardType="phone-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />
        <Input
          label="PIN"
          placeholder="4-digit PIN"
          keyboardType="number-pad"
          maxLength={4}
          isPassword
          value={pin}
          onChangeText={setPin}
        />

        <View style={styles.hintBox}>
          <Text style={styles.hintText}>🔑 Demo: 9812345678 / 5678</Text>
        </View>

        <Button label="Login as Owner" onPress={handleLogin} fullWidth size="lg" loading={loading} style={styles.btn} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: SPACING.xl, paddingTop: SPACING.lg },
  back: { marginBottom: SPACING.xl },
  backText: { color: COLORS.primary, fontSize: FONTS.sizes.md, fontWeight: '600' },
  emoji: { fontSize: 56, textAlign: 'center', marginBottom: SPACING.md },
  title: { fontSize: FONTS.sizes.xxl, fontWeight: '800', color: COLORS.textPrimary, textAlign: 'center', marginBottom: SPACING.xs },
  subtitle: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, textAlign: 'center', marginBottom: SPACING.xl },
  errorBox: {
    backgroundColor: '#FFEBEE', borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.md,
    borderLeftWidth: 3, borderLeftColor: COLORS.danger,
  },
  errorText: { color: COLORS.danger, fontSize: FONTS.sizes.sm },
  hintBox: {
    backgroundColor: COLORS.accent, borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.sm, marginBottom: SPACING.md, alignItems: 'center',
  },
  hintText: { color: COLORS.primary, fontSize: FONTS.sizes.sm, fontWeight: '600' },
  btn: { marginTop: SPACING.md },
});
