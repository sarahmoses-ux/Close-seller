// TwoFactorEnabledScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import Constants from 'expo-constants';

const COLORS = {
  primary: '#FF6B35',
  background: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  successBg: '#FFF3E0',
  success: '#FFB017',
};

const TwoFactorEnabledScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { phoneNumber = '+234****62571' } = (route.params as { phoneNumber?: string }) || {};

  const handleDone = () => {
    navigation.navigate('BuyerProfile');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <View style={styles.badgeWrap}>
          <Feather name="check" size={28} color={COLORS.success} />
        </View>

        <Text style={styles.title}>Two-factor Authentication is{'\n'}ON {phoneNumber}</Text>
        <Text style={styles.subtitle}>
          Dear Customer, We'll send a Verification code to this number when we
          notice an attempted login to your account
        </Text>

        <TouchableOpacity style={styles.okBtn} activeOpacity={0.85} onPress={handleDone}>
          <Text style={styles.okBtnText}>Ok</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background, paddingTop: Constants.statusBarHeight },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  badgeWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.successBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 28,
  },
  okBtn: {
    width: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  okBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});

export default TwoFactorEnabledScreen;