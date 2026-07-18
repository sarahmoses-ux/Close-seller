// SecuritySettingsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Constants from 'expo-constants';

const COLORS = {
  primary: '#FF6B35',
  background: '#F7F7F8',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  border: '#EFEFF1',
  iconBg: '#FFF0EA',
};

const SecuritySettingsScreen: React.FC = () => {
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
        <Text style={styles.title}>Two-factor Authentication</Text>
        <Text style={styles.subtitle}>Add Extra Security with Two-factor Authentication</Text>

        <Image
          source={{ uri: 'https://placehold.co/280x160' }}
          style={styles.illustration}
        />

        <Text style={styles.description}>
          Add extra security to your account anytime you log in to your app
        </Text>

        <Text style={styles.sectionLabel}>How Two-factor Authentication works</Text>

        <View style={styles.infoRow}>
          <View style={styles.infoIconWrap}>
            <Feather name="message-square" size={18} color={COLORS.primary} />
          </View>
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoTitle}>Via Text Message (SMS)</Text>
            <Text style={styles.infoSubtitle}>
              You will always get an OTP anytime you try to log in to your app
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('ChooseSecurityMethod')}
        >
          <Text style={styles.primaryBtnText}>Get started</Text>
        </TouchableOpacity>
      </View>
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
  scrollContent: { paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.textPrimary, marginTop: 8 },
  subtitle: { fontSize: 13, color: COLORS.textSecondary, marginTop: 6, marginBottom: 16 },
  illustration: {
    width: '100%',
    height: 160,
    borderRadius: 16,
    marginBottom: 20,
  },
  description: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19, marginBottom: 24 },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 14 },
  infoRow: { flexDirection: 'row', gap: 12 },
  infoIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.iconBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextWrap: { flex: 1 },
  infoTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  infoSubtitle: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2, lineHeight: 17 },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});

export default SecuritySettingsScreen;