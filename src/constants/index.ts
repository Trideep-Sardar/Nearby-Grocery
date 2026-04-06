// ─────────────────────────────────────────────
//  Nearby Grocery – App Constants
// ─────────────────────────────────────────────

export const COLORS = {
  primary: '#2E7D32',       // deep green
  primaryLight: '#4CAF50',  // light green
  primaryDark: '#1B5E20',
  secondary: '#FF8F00',     // warm amber
  secondaryLight: '#FFB300',
  accent: '#E8F5E9',        // pale green background
  danger: '#D32F2F',
  warning: '#F57C00',
  success: '#388E3C',
  white: '#FFFFFF',
  black: '#1A1A1A',
  grey: '#9E9E9E',
  lightGrey: '#F5F5F5',
  border: '#E0E0E0',
  cardBg: '#FFFFFF',
  shadow: 'rgba(0,0,0,0.08)',
  overlay: 'rgba(0,0,0,0.45)',
  textPrimary: '#1A1A1A',
  textSecondary: '#616161',
  textMuted: '#9E9E9E',
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 30,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const BORDER_RADIUS = {
  sm: 6,
  md: 12,
  lg: 20,
  full: 999,
};

export const PLATFORM_FEE = 5; // ₹ flat platform fee
export const PICKUP_ENCOURAGE_THRESHOLD = 100; // ₹ — encourage pickup below this
export const DELIVERY_NOTE =
  'Delivery may take time depending on shop owner availability. Pickup is recommended for faster service.';
export const PICKUP_TAG = '⚡ Fast · Recommended';

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: 'Order Placed',
  confirmed: 'Confirmed',
  preparing: 'Being Prepared',
  ready: 'Ready for Pickup',
  picked_up: 'Picked Up',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const ORDER_STATUS_COLORS: Record<string, string> = {
  pending: '#FF8F00',
  confirmed: '#1565C0',
  preparing: '#6A1B9A',
  ready: '#2E7D32',
  picked_up: '#2E7D32',
  delivered: '#2E7D32',
  cancelled: '#D32F2F',
};
