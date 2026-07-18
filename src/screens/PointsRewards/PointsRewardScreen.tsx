// PointsRewardsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons, Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Constants from 'expo-constants';

const COLORS = {
  primary: '#FF6B35',
  purple: '#6C4FD8',
  purpleDark: '#5A3FC0',
  background: '#F7F7F8',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  border: '#EFEFF1',
  iconBg: '#F2F2F5',
  success: '#2FB170',
  successBg: '#EAF7EF',
  amberBg: '#FFF3EC',
};

interface ActivityRowProps {
  icon: React.ReactNode;
  iconBgColor?: string;
  title: string;
  subtitle: string;
  points: string;
  done?: boolean;
}

const ActivityRow: React.FC<ActivityRowProps> = ({
  icon,
  iconBgColor = COLORS.iconBg,
  title,
  subtitle,
  points,
  done,
}) => (
  <View style={styles.activityRow}>
    <View style={[styles.activityIconWrap, { backgroundColor: iconBgColor }]}>
      {done ? <Feather name="check" size={16} color={COLORS.success} /> : icon}
    </View>
    <View style={styles.activityTextWrap}>
      <Text style={styles.activityTitle}>{title}</Text>
      <Text style={styles.activitySubtitle}>{subtitle}</Text>
    </View>
    <Text style={styles.activityPoints}>{points}</Text>
  </View>
);

interface VoucherRedeemRowProps {
  label: string;
  minSpend: string;
  validDays: string;
  points: string;
  affordable: boolean;
  needMore?: string;
  badge?: string;
  onRedeem: () => void;
}

const VoucherRedeemRow: React.FC<VoucherRedeemRowProps> = ({
  label,
  minSpend,
  validDays,
  points,
  affordable,
  needMore,
  badge,
  onRedeem,
}) => (
  <View style={[styles.voucherRow, !affordable && styles.voucherRowDisabled]}>
    {badge && (
      <View style={styles.voucherRowBadge}>
        <Text style={styles.voucherRowBadgeText}>{badge}</Text>
      </View>
    )}
    <View style={styles.voucherIconWrap}>
      <MaterialIcons
        name="confirmation-number"
        size={20}
        color={affordable ? COLORS.purple : COLORS.textSecondary}
      />
    </View>
    <View style={styles.voucherTextWrap}>
      <Text style={[styles.voucherLabel, !affordable && styles.voucherTextDisabled]}>
        {label}
      </Text>
      <Text style={[styles.voucherMeta, !affordable && styles.voucherTextDisabled]}>
        Min. spend: {minSpend}
      </Text>
      <Text style={[styles.voucherMeta, !affordable && styles.voucherTextDisabled]}>
        Valid {validDays} days
      </Text>
    </View>
    <View style={styles.voucherActionWrap}>
      <Text style={[styles.voucherPoints, !affordable && styles.voucherTextDisabled]}>
        {points} points
      </Text>
      {affordable ? (
        <TouchableOpacity style={styles.redeemBtn} activeOpacity={0.85} onPress={onRedeem}>
          <Text style={styles.redeemBtnText}>Redeem</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.needMorePill}>
          <Text style={styles.needMoreText}>{needMore}</Text>
        </View>
      )}
    </View>
  </View>
);

type MarketplaceTab = 'vouchers' | 'deals' | 'premium';

const PointsRewardScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = React.useState<MarketplaceTab>('vouchers');

  const currentPoints = 2450;
  const nextTierPoints = 10000;
  const progress = currentPoints / nextTierPoints;

  const handleRedeem = (voucherLabel: string) => {
    // TODO: call redeem-points API for voucherLabel
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="chevron-back" size={22} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Points & Rewards</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('PointsHistory')}
          hitSlop={10}
        >
          <MaterialIcons name="history" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Points hero */}
        <View style={styles.hero}>
          <Text style={styles.heroPoints}>{currentPoints.toLocaleString()} Points</Text>
          <Text style={styles.heroSubtitle}>
            Worth ₦{currentPoints.toLocaleString()} in rewards
          </Text>
          <Text style={styles.heroRate}>1 point = ₦1</Text>
          <TouchableOpacity
            style={styles.redeemHeroBtn}
            activeOpacity={0.85}
            onPress={() => handleRedeem('all')}
          >
            <Feather name="gift" size={16} color="#FFFFFF" />
            <Text style={styles.redeemHeroBtnText}>Redeem Points</Text>
          </TouchableOpacity>
        </View>

        {/* Tier progress */}
        <View style={styles.card}>
          <View style={styles.tierRow}>
            <View style={styles.tierIconWrap}>
              <Feather name="star" size={20} color="#8A8A8E" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.tierTitle}>Silver Member</Text>
              <Text style={styles.tierSubtitle}>24% to next tier</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.tierPointsText}>
                {currentPoints.toLocaleString()} of {nextTierPoints.toLocaleString()}
              </Text>
              <Text style={styles.tierRemainingText}>7,550 to Gold</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>

          <View style={styles.tierLevelsRow}>
            <View style={styles.tierLevel}>
              <View style={[styles.tierDot, { backgroundColor: '#B5651D' }]} />
              <Text style={styles.tierLevelLabel}>Bronze</Text>
              <Text style={styles.tierLevelRange}>0-1.9k</Text>
            </View>
            <View style={styles.tierLevel}>
              <View style={[styles.tierDot, { backgroundColor: '#8A8A8E' }]} />
              <Text style={[styles.tierLevelLabel, styles.tierLevelActive]}>Silver</Text>
              <Text style={styles.tierLevelRange}>2k-9.9k</Text>
            </View>
            <View style={styles.tierLevel}>
              <View style={[styles.tierDot, { backgroundColor: '#F2C230' }]} />
              <Text style={styles.tierLevelLabel}>Gold</Text>
              <Text style={styles.tierLevelRange}>10k-49.9k</Text>
            </View>
            <View style={styles.tierLevel}>
              <View style={[styles.tierDot, { backgroundColor: '#9B51E0' }]} />
              <Text style={styles.tierLevelLabel}>Platinum</Text>
              <Text style={styles.tierLevelRange}>50k+</Text>
            </View>
          </View>

          <View style={styles.perksNotice}>
            <Feather name="zap" size={14} color={COLORS.primary} />
            <Text style={styles.perksNoticeText}>Unlock exclusive perks at Gold</Text>
          </View>
        </View>

        {/* Earn more points */}
        <Text style={styles.sectionHeading}>Earn More Points</Text>

        <Text style={styles.subHeading}>Daily Activities</Text>
        <View style={styles.card}>
          <ActivityRow
            icon={<Feather name="check-circle" size={16} color={COLORS.success} />}
            iconBgColor={COLORS.successBg}
            title="Daily Check-in"
            subtitle="3-day streak 🔥"
            points="+10 points"
            done
          />
          <View style={styles.divider} />
          <ActivityRow
            icon={<Feather name="eye" size={16} color={COLORS.textPrimary} />}
            title="Browse Products"
            subtitle="Per day"
            points="+5 points"
          />
          <View style={styles.divider} />
          <ActivityRow
            icon={<Feather name="share-2" size={16} color={COLORS.textPrimary} />}
            title="Share Products"
            subtitle="Per share"
            points="+15 points"
          />
        </View>

        <Text style={styles.subHeading}>Shopping Actions</Text>
        <View style={styles.card}>
          <ActivityRow
            icon={<Feather name="shopping-bag" size={16} color={COLORS.textPrimary} />}
            title="Complete Purchase"
            subtitle="Per ₦10,000 spent"
            points="+100 points"
          />
          <View style={styles.divider} />
          <ActivityRow
            icon={<Feather name="gift" size={16} color={COLORS.primary} />}
            iconBgColor={COLORS.amberBg}
            title="First Purchase Bonus"
            subtitle="One-time only"
            points="+500 points"
          />
          <View style={styles.divider} />
          <ActivityRow
            icon={<Feather name="star" size={16} color={COLORS.textPrimary} />}
            title="Write Review"
            subtitle="Per review"
            points="+50 points"
          />
        </View>

        {/* Redemption marketplace */}
        <Text style={styles.sectionHeading}>Redemption Marketplace</Text>

        <View style={styles.tabsRow}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'vouchers' && styles.tabActive]}
            onPress={() => setActiveTab('vouchers')}
          >
            <Text style={[styles.tabText, activeTab === 'vouchers' && styles.tabTextActive]}>
              Vouchers
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'deals' && styles.tabActive]}
            onPress={() => setActiveTab('deals')}
          >
            <Text style={[styles.tabText, activeTab === 'deals' && styles.tabTextActive]}>
              Exclusive Deals
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'premium' && styles.tabActive]}
            onPress={() => setActiveTab('premium')}
          >
            <Text style={[styles.tabText, activeTab === 'premium' && styles.tabTextActive]}>
              Premium Features
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'vouchers' && (
          <View style={{ gap: 12 }}>
            <VoucherRedeemRow
              label="₦500 Voucher"
              minSpend="₦10,000"
              validDays="90"
              points="500"
              affordable
              onRedeem={() => handleRedeem('₦500 Voucher')}
            />
            <VoucherRedeemRow
              label="₦1,000 Voucher"
              minSpend="₦20,000"
              validDays="90"
              points="1,000"
              affordable
              badge="Best Value!"
              onRedeem={() => handleRedeem('₦1,000 Voucher')}
            />
            <VoucherRedeemRow
              label="₦2,500 Voucher"
              minSpend="₦50,000"
              validDays="90"
              points="2,500"
              affordable
              onRedeem={() => handleRedeem('₦2,500 Voucher')}
            />
            <VoucherRedeemRow
              label="₦5,000 Voucher"
              minSpend="₦100,000"
              validDays="90"
              points="5,000"
              affordable={false}
              needMore="Need 2,550 more"
              onRedeem={() => {}}
            />
          </View>
        )}

        {activeTab === 'deals' && (
          <View style={styles.card}>
            <Text style={styles.placeholderText}>Exclusive deals coming soon.</Text>
          </View>
        )}

        {activeTab === 'premium' && (
          <View style={styles.card}>
            <Text style={styles.placeholderText}>Premium features coming soon.</Text>
          </View>
        )}

        {/* Expiring soon notice */}
        <TouchableOpacity
          style={styles.expiringBox}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('MyVouchers')}
        >
          <View style={styles.expiringIconWrap}>
            <Feather name="clock" size={18} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.expiringTitle}>500 points expiring soon!</Text>
            <Text style={styles.expiringSubtitle}>Dec 31, 2024 • 14 days left</Text>
          </View>
          <Text style={styles.useNowText}>Use Now</Text>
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
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  scrollContent: { padding: 16, paddingBottom: 32 },
  hero: {
    backgroundColor: COLORS.purple,
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    marginBottom: 16,
  },
  heroPoints: { fontSize: 28, fontWeight: '800', color: '#FFFFFF' },
  heroSubtitle: { fontSize: 14, color: '#E4DEF9', marginTop: 6 },
  heroRate: { fontSize: 12, color: '#C9BEF0', marginTop: 2, marginBottom: 18 },
  redeemHeroBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 28,
  },
  redeemHeroBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  tierRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  tierIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E9E9EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  tierSubtitle: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  tierPointsText: { fontSize: 12, fontWeight: '700', color: COLORS.purple },
  tierRemainingText: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EFEFF1',
    marginBottom: 16,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: COLORS.purple, borderRadius: 3 },
  tierLevelsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  tierLevel: { alignItems: 'center', flex: 1 },
  tierDot: { width: 22, height: 22, borderRadius: 11, marginBottom: 6 },
  tierLevelLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  tierLevelActive: { color: COLORS.purple },
  tierLevelRange: { fontSize: 10, color: COLORS.textSecondary, marginTop: 1 },
  perksNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 12,
  },
  perksNoticeText: { fontSize: 12, color: COLORS.textPrimary, fontWeight: '500' },
  sectionHeading: { fontSize: 17, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 12, marginTop: 4 },
  subHeading: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 },
  activityRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 12 },
  activityIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.iconBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityTextWrap: { flex: 1 },
  activityTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary },
  activitySubtitle: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  activityPoints: { fontSize: 13, fontWeight: '700', color: COLORS.purple },
  divider: { height: 1, backgroundColor: COLORS.border, marginLeft: 48 },
  tabsRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#EDEDEF',
  },
  tabActive: { backgroundColor: COLORS.purple },
  tabText: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  tabTextActive: { color: '#FFFFFF' },
  voucherRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    gap: 12,
    position: 'relative',
  },
  voucherRowDisabled: { opacity: 0.55 },
  voucherRowBadge: {
    position: 'absolute',
    top: -8,
    left: 14,
    backgroundColor: COLORS.successBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  voucherRowBadgeText: { fontSize: 10, fontWeight: '700', color: COLORS.success },
  voucherIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voucherTextWrap: { flex: 1 },
  voucherLabel: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  voucherMeta: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  voucherTextDisabled: { color: '#B8B8BC' },
  voucherActionWrap: { alignItems: 'flex-end', justifyContent: 'space-between' },
  voucherPoints: { fontSize: 12, fontWeight: '700', color: COLORS.purple, marginBottom: 8 },
  redeemBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  redeemBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  needMorePill: {
    backgroundColor: '#F0F0F2',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  needMoreText: { fontSize: 11, color: COLORS.textSecondary, fontWeight: '600' },
  placeholderText: { fontSize: 13, color: COLORS.textSecondary, textAlign: 'center' },
  expiringBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFF6EC',
    borderWidth: 1,
    borderColor: '#FCD9AE',
    borderRadius: 14,
    padding: 14,
    marginTop: 16,
  },
  expiringIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expiringTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary },
  expiringSubtitle: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  useNowText: { fontSize: 13, fontWeight: '700', color: COLORS.primary },
});

export default PointsRewardScreen;