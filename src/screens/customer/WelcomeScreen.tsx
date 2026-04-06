import React from 'react';
import {
  View, Text, StyleSheet,
  TouchableOpacity, StatusBar, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';
import { Button } from '../../components/common';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

export const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Illustration area */}
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🛒</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Hyperlocal Grocery</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.appName}>Nearby{'\n'}Grocery</Text>
        <Text style={styles.tagline}>
          Your neighbourhood kirana store,{'\n'}now in your pocket.
        </Text>

        <View style={styles.features}>
          {['🏪  Browse local shops', '🛍️  Add items to cart', '📦  Pickup or delivery'].map((f) => (
            <Text key={f} style={styles.feature}>{f}</Text>
          ))}
        </View>

        <Button
          label="Order as Customer"
          onPress={() => navigation.navigate('CustomerLogin')}
          fullWidth
          size="lg"
          style={styles.btn}
        />
        <Button
          label="I'm a Shop Owner"
          onPress={() => navigation.navigate('OwnerLogin')}
          fullWidth
          size="lg"
          variant="outline"
          style={styles.btnSecond}
        />

        <Text style={styles.hint}>MVP · Mock data · Easy to extend</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  hero: {
    flex: 1,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: { fontSize: 96 },
  badge: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs,
  },
  badgeText: { color: COLORS.white, fontWeight: '700', fontSize: FONTS.sizes.sm, letterSpacing: 1 },
  content: {
    flex: 1.2,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  appName: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: '800',
    color: COLORS.primary,
    lineHeight: 38,
    marginBottom: SPACING.sm,
  },
  tagline: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  features: { marginBottom: SPACING.xl, gap: SPACING.xs },
  feature: { fontSize: FONTS.sizes.md, color: COLORS.textPrimary, lineHeight: 26 },
  btn: { marginBottom: SPACING.sm },
  btnSecond: { marginBottom: SPACING.md },
  hint: {
    textAlign: 'center',
    fontSize: FONTS.sizes.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
});
