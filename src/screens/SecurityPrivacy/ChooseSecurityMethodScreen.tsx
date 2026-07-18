// ChooseSecurityMethodScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Constants from 'expo-constants';

const COLORS = {
  primary: '#FF6B35',
  background: '#F7F7F8',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  border: '#EFEFF1',
  cardBg: '#FFF6F2',
  iconBg: '#FFFFFF',
};

interface MethodCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  linkLabel?: string;
  onLinkPress?: () => void;
  onPress: () => void;
}

const MethodCard: React.FC<MethodCardProps> = ({
  icon,
  title,
  subtitle,
  linkLabel,
  onLinkPress,
  onPress,
}) => (
  <TouchableOpacity style={styles.card} activeOpacity={0.7} onPress={onPress}>
    <View style={styles.cardIconWrap}>{icon}</View>
    <View style={styles.cardTextWrap}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
      {linkLabel && (
        <TouchableOpacity onPress={onLinkPress} hitSlop={6}>
          <Text style={styles.cardLink}>{linkLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
    <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
  </TouchableOpacity>
);

const ChooseSecurityMethodScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Security</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Choose Your Security Method</Text>
        <Text style={styles.subtitle}>
          You will always get an OTP anytime you try to log in to your app.
          Choose the method that works best for you
        </Text>

        <MethodCard
          icon={<Feather name="message-square" size={18} color={COLORS.primary} />}
          title="Text Message (SMS)"
          subtitle="You will get an OTP on your number +234***47289 to get you setup"
          linkLabel="Use a Different Number"
          onPress={() => navigation.navigate('EnterOtpCode', { method: 'sms' })}
          onLinkPress={() => navigation.navigate('EnterOtpCode', { method: 'sms', changeNumber: true })}
        />

        <MethodCard
          icon={<MaterialCommunityIcons name="shield-key-outline" size={18} color={COLORS.primary} />}
          title="Google Authenticator App"
          subtitle="Setup your account on Google Authenticator App to generate login code"
          onPress={() => navigation.navigate('AuthenticatorApp')}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background, paddingTop: Constants.statusBarHeight },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: Constants.statusBarHeight,
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 32 },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, marginTop: 8 },
  subtitle: { fontSize: 13, color: COLORS.textSecondary, marginTop: 8, marginBottom: 20, lineHeight: 19 },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    padding: 14,
    gap: 12,
    marginBottom: 14,
  },
  cardIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.iconBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTextWrap: { flex: 1 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  cardSubtitle: { fontSize: 12, color: COLORS.textSecondary, marginTop: 3, lineHeight: 17 },
  cardLink: { fontSize: 12, fontWeight: '600', color: COLORS.primary, marginTop: 6 },
});

export default ChooseSecurityMethodScreen;