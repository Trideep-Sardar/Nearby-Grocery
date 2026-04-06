import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet,
  Animated, TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';
import { Button } from '../../components/common';
import { useOrderStore } from '../../store';

type Nav = NativeStackNavigationProp<RootStackParamList, 'OrderSuccess'>;
type Route = RouteProp<RootStackParamList, 'OrderSuccess'>;

export const OrderSuccessScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { orderId } = route.params;
  const { getOrderById } = useOrderStore();
  const order = getOrderById(orderId);

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 6, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.content}>
        <Animated.View style={[styles.checkCircle, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.checkEmoji}>✅</Text>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
          <Text style={styles.title}>Order Placed!</Text>
          <Text style={styles.orderId}>Order #{order?.id.slice(-6).toUpperCase()}</Text>
          <Text style={styles.subtitle}>
            Your order has been sent to {order?.shopName}. They will confirm shortly.
          </Text>

          {order && (
            <View style={styles.detailCard}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Fulfillment</Text>
                <Text style={styles.detailValue}>
                  {order.fulfillmentType === 'pickup' ? '📦 Pickup' : '🛵 Delivery'}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Items</Text>
                <Text style={styles.detailValue}>{order.items.length}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Total Paid</Text>
                <Text style={[styles.detailValue, { color: COLORS.primary }]}>₹{order.total}</Text>
              </View>
              {order.estimatedPickupTime && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Est. Pickup</Text>
                  <Text style={styles.detailValue}>{order.estimatedPickupTime}</Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.tip}>
            <Text style={styles.tipText}>
              💡 You'll get a status update when the shop confirms your order.
              {/* TODO (Backend): Add push notification via FCM on order status change */}
            </Text>
          </View>
        </Animated.View>
      </View>

      <View style={styles.footer}>
        <Button
          label="Track Order"
          onPress={() => navigation.navigate('OrderDetail', { orderId })}
          fullWidth
          size="lg"
          style={{ marginBottom: SPACING.sm }}
        />
        <Button
          label="Back to Home"
          onPress={() => navigation.reset({ index: 0, routes: [{ name: 'CustomerTabs' }] })}
          fullWidth
          variant="outline"
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: SPACING.xl, paddingBottom: SPACING.xxl,
  },
  checkCircle: {
    width: 110, height: 110, borderRadius: 55,
    backgroundColor: COLORS.accent,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: SPACING.xl,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },
  checkEmoji: { fontSize: 58 },
  title: {
    fontSize: FONTS.sizes.xxxl, fontWeight: '800',
    color: COLORS.primary, marginBottom: SPACING.xs, textAlign: 'center',
  },
  orderId: {
    fontSize: FONTS.sizes.sm, color: COLORS.textMuted,
    fontWeight: '600', marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONTS.sizes.md, color: COLORS.textSecondary,
    textAlign: 'center', lineHeight: 22, marginBottom: SPACING.lg,
  },
  detailCard: {
    width: '100%', backgroundColor: COLORS.lightGrey,
    borderRadius: BORDER_RADIUS.lg, padding: SPACING.lg,
    marginBottom: SPACING.md, gap: SPACING.xs,
  },
  detailRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  detailLabel: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  detailValue: { fontSize: FONTS.sizes.sm, fontWeight: '700', color: COLORS.textPrimary },
  tip: {
    backgroundColor: '#FFF8E1', borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md, width: '100%',
  },
  tipText: { fontSize: FONTS.sizes.sm, color: '#6D4C00', lineHeight: 20 },
  footer: { padding: SPACING.xl, gap: SPACING.xs },
});
