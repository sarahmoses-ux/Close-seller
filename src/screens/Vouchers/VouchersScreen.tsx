// MyVouchersScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons, Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import Constants from 'expo-constants';

const COLORS = {
  primary: '#FF6B35',
  purple: '#6C4FD8',
  background: '#F7F7F8',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  border: '#EFEFF1',
  success: '#2FB170',
  successBg: '#EAF7EF',
  warnBg: '#FDECEC',
  warnText: '#D93636',
  blueBg: '#E8F1FF',
  blueText: '#2F80ED',
};

type VoucherStatus = 'available' | 'used' | 'expired';

interface Voucher {
  id: string;
  amountLabel: string;
  badge: { label: string; type: 'success' | 'blue' | 'warn' };
  minSpend: string;
  validFor: string;
  dateLabel: string;
  daysLeftLabel?: string;
  code: string;
  status: VoucherStatus;
}

const VOUCHERS: Voucher[] = [
  {
    id: '1',
    amountLabel: '₦500 OFF',
    badge: { label: 'Auto-Earned', type: 'success' },
    minSpend: '₦10,000',
    validFor: 'Electronics, Fashion',
    dateLabel: 'Expires: Dec 31, 2024',
    daysLeftLabel: '7 days left',
    code: 'VOUCHERXYZ123',
    status: 'available',
  },
  {
    id: '2',
    amountLabel: '₦1,000 OFF',
    badge: { label: 'Referral Bonus', type: 'blue' },
    minSpend: '₦25,000',
    validFor: 'All Categories',
    dateLabel: 'Expires: Jan 15, 2025',
    daysLeftLabel: '21 days left',
    code: 'REFERABC456',
    status: 'available',
  },
  {
    id: '3',
    amountLabel: '₦1,000 OFF',
    badge: { label: 'Promo Code', type: 'warn' },
    minSpend: '₦15,000',
    validFor: 'Home & Garden',
    dateLabel: 'Expires: Feb 28, 2025',
    daysLeftLabel: '45 days left',
    code: 'PROMO789DEF',
    status: 'available',
  },
  {
    id: '4',
    amountLabel: '₦500 OFF',
    badge: { label: 'Auto-Earned', type: 'success' },
    minSpend: '₦10,000',
    validFor: 'Electronics, Fashion',
    dateLabel: 'Expired: Dec 31, 2026',
    code: 'VOUCHERXYZ123',
    status: 'expired',
  },
];

interface VoucherCardProps {
  voucher: Voucher;
  onApply: () => void;
  onCopyCode: () => void;
  onViewTerms: () => void;
}

const badgeColors: Record<Voucher['badge']['type'], { bg: string; text: string }> = {
  success: { bg: COLORS.successBg, text: COLORS.success },
  blue: { bg: COLORS.blueBg, text: COLORS.blueText },
  warn: { bg: '#FFF0EA', text: COLORS.primary },
};

const VoucherCard: React.FC<VoucherCardProps> = ({
  voucher,
  onApply,
  onCopyCode,
  onViewTerms,
}) => {
  const colors = badgeColors[voucher.badge.type];
  const isExpired = voucher.status === 'expired';
  const isUsed = voucher.status === 'used';

  return (
    <View style={styles.voucherCard}>
      <View style={styles.voucherAccentBar} />
      <View style={styles.voucherCardContent}>
        <View style={styles.voucherCardHeader}>
          <Text
            style={[
              styles.voucherAmount,
              isExpired && styles.voucherAmountExpired,
            ]}
          >
            {voucher.amountLabel}
          </Text>
          <TouchableOpacity onPress={onCopyCode} hitSlop={8}>
            <Feather name="copy" size={16} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: colors.bg }]}>
            <Text style={[styles.badgeText, { color: colors.text }]}>
              {voucher.badge.label}
            </Text>
          </View>
          {voucher.status === 'available' && voucher.daysLeftLabel && (
            <View style={[styles.badge, { backgroundColor: '#FFF0EA' }]}>
              <Text style={[styles.badgeText, { color: COLORS.primary }]}>
                Expires Soon!
              </Text>
            </View>
          )}
          {isExpired && (
            <View style={[styles.badge, { backgroundColor: '#F0F0F2' }]}>
              <Text style={[styles.badgeText, { color: COLORS.textSecondary }]}>
                Expired
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.voucherMeta}>Min. spend: {voucher.minSpend}</Text>
        <Text style={styles.voucherMeta}>Valid for: {voucher.validFor}</Text>
        <Text style={styles.voucherMeta}>
          {voucher.dateLabel}
          {voucher.daysLeftLabel ? ` • ${voucher.daysLeftLabel}` : ''}
        </Text>

        <View style={styles.codeRow}>
          <Text style={styles.codeLabel}>Code:</Text>
          <Text style={styles.codeValue}>{voucher.code}</Text>
        </View>

        <View style={styles.cardFooter}>
          <TouchableOpacity
            style={[
              styles.applyBtn,
              (isExpired || isUsed) && styles.applyBtnDisabled,
            ]}
            activeOpacity={0.85}
            onPress={onApply}
            disabled={isExpired || isUsed}
          >
            <Text style={styles.applyBtnText}>
              {isUsed ? 'Voucher Used' : 'Apply Now'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onViewTerms} hitSlop={6}>
            <Text style={styles.viewTermsText}>View Terms</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const MyVouchersScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<VoucherStatus>('available');
  const [promoCode, setPromoCode] = useState('');

  const filtered = VOUCHERS.filter((v) => v.status === activeTab);

  const handleApply = (voucher: Voucher) => {
    // TODO: navigate to checkout / apply voucher to active cart
  };

  const handleCopyCode = async (code: string) => {
    await Clipboard.setStringAsync(code);
  };

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    // TODO: call apply-promo-code API with promoCode
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="chevron-back" size={22} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Vouchers</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('VoucherHistory')}
          hitSlop={10}
        >
          <MaterialIcons name="history" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary hero */}
        <View style={styles.hero}>
          <Text style={styles.heroAmount}>₦2,500 Available</Text>
          <View style={styles.heroMetaRow}>
            <Text style={styles.heroMetaText}>5 vouchers ready to use</Text>
            <Text style={styles.heroMetaText}>2 expired</Text>
          </View>
        </View>

        {/* Earn more progress */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardHeading}>Earn More Vouchers</Text>
            <Feather name="chevron-down" size={18} color={COLORS.textSecondary} />
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.progressLabel}>₦45,000 of ₦50,000</Text>
            <Text style={styles.progressPercent}>90%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '90%' }]} />
          </View>
          <Text style={styles.progressHint}>
            Spend ₦5,000 more{'\n'}₦500 voucher unlocks at ₦50,000
          </Text>
        </View>

        {/* Status tabs */}
        <View style={styles.statusTabsRow}>
          <TouchableOpacity
            style={[styles.statusTab, activeTab === 'available' && styles.statusTabActive]}
            onPress={() => setActiveTab('available')}
          >
            <Text
              style={[
                styles.statusTabText,
                activeTab === 'available' && styles.statusTabTextActive,
              ]}
            >
              Available (5)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statusTab, activeTab === 'used' && styles.statusTabActive]}
            onPress={() => setActiveTab('used')}
          >
            <Text
              style={[
                styles.statusTabText,
                activeTab === 'used' && styles.statusTabTextActive,
              ]}
            >
              Used
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statusTab, activeTab === 'expired' && styles.statusTabActive]}
            onPress={() => setActiveTab('expired')}
          >
            <Text
              style={[
                styles.statusTabText,
                activeTab === 'expired' && styles.statusTabTextActive,
              ]}
            >
              Expired
            </Text>
          </TouchableOpacity>
        </View>

        {/* Voucher list */}
        <View style={{ gap: 14 }}>
          {filtered.map((v) => (
            <VoucherCard
              key={v.id}
              voucher={v}
              onApply={() => handleApply(v)}
              onCopyCode={() => handleCopyCode(v.code)}
              onViewTerms={() => navigation.navigate('VoucherTerms', { voucherId: v.id })}
            />
          ))}
          {filtered.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No vouchers in this category yet.</Text>
            </View>
          )}
        </View>

        {/* Promo code */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Have a Promo Code?</Text>
          <View style={styles.promoRow}>
            <TextInput
              style={styles.promoInput}
              value={promoCode}
              onChangeText={setPromoCode}
              placeholder="Enter promo code"
              placeholderTextColor={COLORS.textSecondary}
              autoCapitalize="characters"
            />
            <TouchableOpacity
              style={styles.promoApplyBtn}
              activeOpacity={0.85}
              onPress={handleApplyPromo}
            >
              <Text style={styles.promoApplyBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer links */}
        <TouchableOpacity
          style={styles.linkRow}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('HowToEarnVouchers')}
        >
          <Text style={styles.linkText}>How to Earn Vouchers</Text>
          <Feather name="chevron-right" size={18} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <View style={styles.divider} />
        <TouchableOpacity
          style={styles.linkRow}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('HowToUseVouchers')}
        >
          <Text style={styles.linkText}>How to Use Vouchers</Text>
          <Feather name="chevron-right" size={18} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background , paddingTop: Constants.statusBarHeight },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.card,
    paddingTop: Constants.statusBarHeight,
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  scrollContent: { padding: 16, paddingBottom: 32 },
  hero: {
    backgroundColor: COLORS.purple,
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
  },
  heroAmount: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
  heroMetaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  heroMetaText: { fontSize: 12, color: '#E4DEF9' },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardHeading: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 10 },
  progressLabel: { fontSize: 12, color: COLORS.textSecondary },
  progressPercent: { fontSize: 12, fontWeight: '700', color: COLORS.purple },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EFEFF1',
    marginVertical: 10,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: COLORS.purple, borderRadius: 3 },
  progressHint: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary, lineHeight: 18 },
  statusTabsRow: {
    flexDirection: 'row',
    backgroundColor: '#EDEDEF',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  statusTab: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: 10 },
  statusTabActive: { backgroundColor: COLORS.card },
  statusTabText: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  statusTabTextActive: { color: COLORS.textPrimary },
  voucherCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    overflow: 'hidden',
  },
  voucherAccentBar: { width: 4, backgroundColor: COLORS.purple },
  voucherCardContent: { flex: 1, padding: 16 },
  voucherCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  voucherAmount: { fontSize: 18, fontWeight: '800', color: COLORS.purple },
  voucherAmountExpired: { color: '#B8B8BC' },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 8, marginBottom: 10 },
  badge: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 20 },
  badgeText: { fontSize: 10, fontWeight: '700' },
  voucherMeta: { fontSize: 12, color: COLORS.textSecondary, marginBottom: 3 },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 10,
    marginBottom: 14,
  },
  codeLabel: { fontSize: 12, color: COLORS.textSecondary },
  codeValue: { fontSize: 12, fontWeight: '700', color: COLORS.textPrimary, letterSpacing: 0.5 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  applyBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 24,
  },
  applyBtnDisabled: { backgroundColor: '#D9D9DC' },
  applyBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  viewTermsText: { fontSize: 12, fontWeight: '600', color: COLORS.purple },
  emptyState: { alignItems: 'center', paddingVertical: 32 },
  emptyStateText: { fontSize: 13, color: COLORS.textSecondary },
  promoRow: { flexDirection: 'row', gap: 10 },
  promoInput: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  promoApplyBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  promoApplyBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  linkText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  divider: { height: 1, backgroundColor: COLORS.border },
});

export default MyVouchersScreen;