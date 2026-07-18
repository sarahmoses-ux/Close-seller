// ReferralCard.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

const COLORS = {
  primary: '#FF6B35',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  codeBg: '#FFF0EA',
  codeBorder: '#FFD6C2',
};

interface ReferralCardProps {
  amount: string;
  code: string;
  onShare?: () => void;
}

const ReferralCard: React.FC<ReferralCardProps> = ({
  amount,
  code,
  onShare,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <View style={styles.card}>
      <View style={styles.iconRow}>
        <View style={styles.giftIconWrap}>
          <Feather name="gift" size={16} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Invite Friends, Earn {amount}</Text>
      </View>
      <Text style={styles.subtitle}>
        Share your referral code and earn rewards
      </Text>

      <View style={styles.codeRow}>
        <View style={styles.codePill}>
          <Text style={styles.codeText}>{code}</Text>
        </View>
        <TouchableOpacity style={styles.copyBtn} onPress={handleCopy} activeOpacity={0.8}>
          <Feather
            name={copied ? 'check' : 'copy'}
            size={14}
            color={COLORS.primary}
          />
          <Text style={styles.copyBtnText}>{copied ? 'Copied' : 'Copy'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.shareBtn} activeOpacity={0.85} onPress={onShare}>
        <Feather name="share-2" size={16} color="#FFFFFF" />
        <Text style={styles.shareBtnText}>Share Your Code</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0F0F2',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  giftIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.codeBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flexShrink: 1,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  codePill: {
    flex: 1,
    backgroundColor: COLORS.codeBg,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.codeBorder,
  },
  codeText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.codeBorder,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  copyBtnText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 12,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
  },
  shareBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
});

export default ReferralCard;