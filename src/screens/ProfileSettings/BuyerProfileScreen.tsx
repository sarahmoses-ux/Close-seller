/// BuyerProfileScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
} from 'react-native';
import { Ionicons, Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Constants from 'expo-constants';

import ConfirmModal from '../../components/modals/ConfirmModal';
import ReferralCard from '../../components/profile/ReferralCard';

const COLORS = {
  primary: '#FF6B35',
  purple: '#6C5CE7',
  background: '#FAFAFA',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  border: '#EFEFF1',
  danger: '#E14434',
  sectionHeaderBg: '#F5F1EA',
  // per-row accent colors
  lavenderBg: '#EEEAFB',
  lavenderIcon: '#7B6FE0',
  amberBg: '#FFF1DE',
  amberIcon: '#F5A623',
  blueBg: '#E8F1FF',
  blueIcon: '#2F80ED',
  greenBg: '#E9F7EF',
  greenIcon: '#27AE60',
  redBg: '#FDECEC',
  redIcon: '#E14434',
  peachBg: '#FDEDE6',
  peachIcon: '#F2994A',
};

interface SettingsRowProps {
  icon: React.ReactNode;
  iconBgColor?: string;
  title: string;
  subtitle: string;
  rightElement?: React.ReactNode;
  onPress?: () => void;
}

const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  iconBgColor = COLORS.lavenderBg,
  title,
  subtitle,
  rightElement,
  onPress,
}) => (
  <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.rowIconWrap, { backgroundColor: iconBgColor }]}>
      {icon}
    </View>
    <View style={styles.rowTextWrap}>
      <Text style={styles.rowTitle}>{title}</Text>
      <Text style={styles.rowSubtitle}>{subtitle}</Text>
    </View>
    {rightElement ?? (
      <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
    )}
  </TouchableOpacity>
);

interface BadgeProps {
  label: string;
  color?: string;
  textColor?: string;
}

const Badge: React.FC<BadgeProps> = ({
  label,
  color = COLORS.blueBg,
  textColor = COLORS.blueIcon,
}) => (
  <View style={[styles.badge, { backgroundColor: color }]}>
    <Text style={[styles.badgeText, { color: textColor }]}>{label}</Text>
  </View>
);

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => (
  <View style={styles.section}>
    <View style={styles.sectionCard}>
      <View style={styles.sectionHeaderBar}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  </View>
);

const BuyerProfileScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const referralCode = 'EBUKAWILLIE2024';

  const handleLogout = () => {
    // TODO: clear auth/session, then reset navigation to auth stack
    // navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="chevron-back" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile summary — tapping also goes to Update Profile */}
        <TouchableOpacity
          style={styles.profileCard}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('UpdateProfile')}
        >
          <Image
            source={{ uri: 'https://placehold.co/56x56' }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.profileName}>Ebuka William</Text>
            <Text style={styles.profileEmail}>ebuka123@example.xyz</Text>
          </View>
        </TouchableOpacity>

        {/* Account Settings */}
        <Section title="Account Settings">
          <SettingsRow
            icon={<Feather name="user" size={18} color={COLORS.lavenderIcon} />}
            iconBgColor={COLORS.lavenderBg}
            title="Profile Settings"
            subtitle="Update personal information"
            onPress={() => navigation.navigate('UpdateProfile')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<Feather name="bell" size={18} color={COLORS.amberIcon} />}
            iconBgColor={COLORS.amberBg}
            title="Notification"
            subtitle="Manage alerts and emails"
            rightElement={
              <Switch
                value={notificationsOn}
                onValueChange={setNotificationsOn}
                trackColor={{ false: '#F3D9CC', true: COLORS.primary }}
                thumbColor="#FFFFFF"
              />
            }
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<Feather name="credit-card" size={18} color={COLORS.blueIcon} />}
            iconBgColor={COLORS.blueBg}
            title="Payment Methods"
            subtitle="Manage cards and accounts"
            rightElement={
              <View style={styles.rightGroup}>
                <Badge label="2 cards" color={COLORS.blueBg} textColor={COLORS.blueIcon} />
                <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
              </View>
            }
            onPress={() => navigation.navigate('PaymentMethods')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<Feather name="map-pin" size={18} color={COLORS.greenIcon} />}
            iconBgColor={COLORS.greenBg}
            title="Addresses"
            subtitle="Delivery addresses"
            rightElement={
              <View style={styles.rightGroup}>
                <Badge label="3 saved" color={COLORS.greenBg} textColor={COLORS.greenIcon} />
                <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
              </View>
            }
            onPress={() => navigation.navigate('Addresses')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<Feather name="lock" size={18} color={COLORS.redIcon} />}
            iconBgColor={COLORS.redBg}
            title="Security"
            subtitle="Password, & 2FA"
            onPress={() => navigation.navigate('SecuritySettings')}
          />
        </Section>

        {/* Orders & Transactions */}
        <Section title="Orders & Transactions">
          <SettingsRow
            icon={<Feather name="package" size={18} color={COLORS.lavenderIcon} />}
            iconBgColor={COLORS.lavenderBg}
            title="My Orders"
            subtitle="Track and manage your orders"
            rightElement={
              <View style={styles.rightGroup}>
                <Badge label="3 active" color={COLORS.peachBg} textColor={COLORS.peachIcon} />
                <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
              </View>
            }
            onPress={() => navigation.navigate('MyOrders')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<MaterialIcons name="local-offer" size={18} color={COLORS.peachIcon} />}
            iconBgColor={COLORS.peachBg}
            title="Vouchers"
            subtitle="View and redeem your vouchers"
            rightElement={
              <View style={styles.rightGroup}>
                <Badge label="5 available" color={COLORS.greenBg} textColor={COLORS.greenIcon} />
                <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
              </View>
            }
            onPress={() => navigation.navigate('MyVouchers')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<Feather name="star" size={18} color={COLORS.lavenderIcon} />}
            iconBgColor={COLORS.lavenderBg}
            title="Points & Rewards"
            subtitle="2,450 points available"
            onPress={() => navigation.navigate('PointsReward')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<Feather name="dollar-sign" size={18} color={COLORS.blueIcon} />}
            iconBgColor={COLORS.blueBg}
            title="Transaction History"
            subtitle="View all payments and refunds"
            onPress={() => navigation.navigate('TransactionHistory')}
          />
        </Section>

        {/* Social & Referrals */}
        <Section title="Social & Referrals">
          <SettingsRow
            icon={<Feather name="users" size={18} color={COLORS.peachIcon} />}
            iconBgColor={COLORS.peachBg}
            title="Referrals"
            subtitle="Invite friends, earn rewards"
            rightElement={
              <View style={styles.rightGroup}>
                <Badge label="3 active" color={COLORS.greenBg} textColor={COLORS.greenIcon} />
                <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
              </View>
            }
            onPress={() => navigation.navigate('Referrals')}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<Feather name="alert-triangle" size={18} color={COLORS.redIcon} />}
            iconBgColor={COLORS.redBg}
            title="Raise Dispute"
            subtitle="2 dispute raised"
            onPress={() => navigation.navigate('RaiseDispute', { orderId: 'ORD-2024-001234' })}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon={<Feather name="bookmark" size={18} color={COLORS.lavenderIcon} />}
            iconBgColor={COLORS.lavenderBg}
            title="Wishlist"
            subtitle="45 saved products"
            onPress={() => navigation.navigate('Wishlist')}
          />
        </Section>

        {/* Referral card — imported component, not inline markup */}
        <View style={{ marginBottom: 16 }}>
          <ReferralCard
            amount="₦1,000"
            code={referralCode}
            onShare={() => {
              // TODO: open native Share sheet
            }}
          />
        </View>

        {/* Become a vendor */}
        <TouchableOpacity
          style={styles.outlineBtn}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('BecomeVendor')}
        >
          <MaterialIcons name="storefront" size={18} color={COLORS.purple} />
          <Text style={styles.outlineBtnText}>Become a Vendor</Text>
        </TouchableOpacity>

        {/* Log out — opens ConfirmModal — plain link, no box */}
        <TouchableOpacity
          style={styles.logoutBtn}
          activeOpacity={0.7}
          onPress={() => setShowLogoutModal(true)}
        >
          <Feather name="log-out" size={16} color={COLORS.danger} />
          <Text style={styles.logoutBtnText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Logout confirmation modal — imported component */}
      <ConfirmModal
        visible={showLogoutModal}
        variant="logout"
        title="Logout?"
        subtitle="Dear User, this action will log you out!"
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Constants.statusBarHeight,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.lavenderBg,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  profileEmail: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  section: {
    marginBottom: 20,
  },
  sectionCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    overflow: 'hidden',
  },
  sectionHeaderBar: {
    backgroundColor: COLORS.sectionHeaderBg,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    gap: 12,
  },
  rowIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTextWrap: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 64,
  },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.purple,
    borderRadius: 30,
    paddingVertical: 14,
    marginBottom: 14,
  },
  outlineBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.purple,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
  },
  logoutBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.danger,
  },
});

export default BuyerProfileScreen;