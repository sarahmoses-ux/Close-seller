// EnterOtpCodeScreen.tsx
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
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import Constants from 'expo-constants';
const COLORS = {
  primary: '#FF6B35',
  background: '#F7F7F8',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  border: '#E5E5E7',
};

type OtpRouteParams = {
  method?: 'sms' | 'authenticator';
  phoneNumber?: string;
};

const EnterOtpCodeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { method = 'sms', phoneNumber = '+234***62728' } =
    (route.params as OtpRouteParams) || {};

  const [otp, setOtp] = useState('');

  const handleChange = (text: string) => {
    const digitsOnly = text.replace(/[^0-9]/g, '').slice(0, 6);
    setOtp(digitsOnly);
    if (digitsOnly.length === 6) {
      // TODO: call verify-OTP API with digitsOnly
      navigation.navigate('TwoFactorEnabled', { phoneNumber });
    }
  };

  const handleResend = () => {
    // TODO: call resend-OTP API
  };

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
        <Text style={styles.title}>Enter OTP Code</Text>
        <Text style={styles.description}>
          {method === 'sms'
            ? `Enter the 6-Digits code that we sent to ${phoneNumber} to finish setting up the two-factor Authentication`
            : 'Enter the 6-Digits code shown in your Google Authenticator App to finish setting up the two-factor Authentication'}
        </Text>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>OTP</Text>
          <TextInput
            style={styles.input}
            value={otp}
            onChangeText={handleChange}
            placeholder="Enter 6-Digits code"
            placeholderTextColor={COLORS.textSecondary}
            keyboardType="number-pad"
            maxLength={6}
          />
        </View>

        {method === 'sms' && (
          <View style={styles.resendRow}>
            <Text style={styles.resendText}>Didn't get Code? </Text>
            <TouchableOpacity onPress={handleResend} hitSlop={6}>
              <Text style={styles.resendLink}>Resend</Text>
            </TouchableOpacity>
          </View>
        )}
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
  description: { fontSize: 13, color: COLORS.textSecondary, marginTop: 8, marginBottom: 24, lineHeight: 19 },
  fieldWrap: { marginBottom: 12 },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.textPrimary,
    letterSpacing: 2,
  },
  resendRow: { flexDirection: 'row', marginTop: 4 },
  resendText: { fontSize: 12, color: COLORS.textSecondary },
  resendLink: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },
});

export default EnterOtpCodeScreen;