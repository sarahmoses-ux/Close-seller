// RaiseDisputeScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons, Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import Constants from 'expo-constants';

const COLORS = {
  primary: '#FF6B35',
  purple: '#6C4FD8',
  purpleLight: '#EFEAFB',
  background: '#F7F7F8',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  border: '#EFEFF1',
  success: '#2FB170',
  successBg: '#EAF7EF',
  warnBg: '#FDECEC',
  warnText: '#D93636',
  infoBg: '#EAF3FD',
  infoText: '#2E6FD9',
  disabledBtn: '#F4B79C',
};

interface RadioOptionProps {
  title: string;
  subtitle: string;
  selected: boolean;
  onSelect: () => void;
  children?: React.ReactNode;
}

const RadioOption: React.FC<RadioOptionProps> = ({
  title,
  subtitle,
  selected,
  onSelect,
  children,
}) => (
  <View>
    <TouchableOpacity style={styles.radioRow} activeOpacity={0.7} onPress={onSelect}>
      <View style={[styles.radioCircle, selected && styles.radioCircleSelected]}>
        {selected && <View style={styles.radioDot} />}
      </View>
      <View style={styles.radioTextWrap}>
        <Text style={styles.radioTitle}>{title}</Text>
        <Text style={styles.radioSubtitle}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
    {selected && children}
  </View>
);

type DisputeReason =
  | 'not_as_described'
  | 'wrong_item'
  | 'damaged'
  | 'never_received'
  | 'other';

type Resolution = 'full_refund' | 'partial_refund' | 'replacement';

const RaiseDisputeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { orderId = 'ORD-2024-001234' } = (route.params as { orderId?: string }) || {};

  const [reason, setReason] = useState<DisputeReason | null>(null);
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [resolution, setResolution] = useState<Resolution | null>(null);
  const [partialAmount, setPartialAmount] = useState('');
  const [showAdditionalDetails, setShowAdditionalDetails] = useState(false);
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const REASONS: { id: DisputeReason; title: string; subtitle: string }[] = [
    { id: 'not_as_described', title: 'Product not as described', subtitle: 'Mismatch between listing and received item' },
    { id: 'wrong_item', title: 'Wrong item received', subtitle: 'Different product entirely' },
    { id: 'damaged', title: 'Damaged or defective product', subtitle: 'Physical damage or functionality issues' },
    { id: 'never_received', title: 'Never received order', subtitle: "Vendor marked shipped but item didn't arrive" },
    { id: 'other', title: 'Other issue', subtitle: 'Custom explanation' },
  ];

  const handlePickPhotos = async (fromCamera: boolean) => {
    const permission = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = fromCamera
      ? await ImagePicker.launchCameraAsync({ quality: 0.7 })
      : await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsMultipleSelection: true,
          selectionLimit: 5 - photos.length,
          quality: 0.7,
        });

    if (!result.canceled) {
      const uris = result.assets.map((a) => a.uri);
      setPhotos((prev) => [...prev, ...uris].slice(0, 5));
    }
  };

  const handleRemovePhoto = (uri: string) => {
    setPhotos((prev) => prev.filter((p) => p !== uri));
  };

  const handlePickVideo = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      quality: 0.7,
      videoMaxDuration: 60,
    });

    if (!result.canceled) {
      setVideoUri(result.assets[0].uri);
    }
  };

  const isValid =
    reason !== null &&
    description.trim().length >= 50 &&
    photos.length >= 2 &&
    resolution !== null &&
    (resolution !== 'partial_refund' || partialAmount.trim().length > 0) &&
    confirmed;

  const handleSubmit = () => {
    if (!isValid) return;
    // TODO: call raise-dispute API with { orderId, reason, description, photos, videoUri, resolution, partialAmount, additionalDetails }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Ionicons name="chevron-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Raise Dispute</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Feather name="x" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Fair resolution banner */}
        <View style={styles.banner}>
          <View style={styles.bannerIconWrap}>
            <MaterialIcons name="balance" size={22} color="#FFFFFF" />
          </View>
          <Text style={styles.bannerTitle}>Fair Resolution Guaranteed</Text>
          <Text style={styles.bannerSubtitle}>
            Admin will review evidence from both parties and make a binding
            decision within 3-5 business days
          </Text>
        </View>

        {/* Order info */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Order Information</Text>
          <View style={styles.orderRow}>
            <Image
              source={require('../../assets/image 24.png')}
              style={styles.orderImage}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.orderTitle}>Premium Iphone 17 Pro Max</Text>
              <View style={styles.vendorRow}>
                <Image
                  source={require('../../assets/Nigerian electronics vendor profile photo.png')}
                  style={styles.vendorAvatar}
                />
                <Text style={styles.vendorName}>TechHub NG</Text>
                <Feather name="check-circle" size={12} color={COLORS.success} />
              </View>
              <Text style={styles.orderId}>Order #{orderId}</Text>
              <Text style={styles.orderPrice}>₦1,245,000</Text>
            </View>
          </View>
          <View style={styles.orderStatusRow}>
            <View style={styles.escrowBadge}>
              <Feather name="shield" size={12} color={COLORS.success} />
              <Text style={styles.escrowBadgeText}>In Escrow</Text>
            </View>
            <Text style={styles.awaitingText}>Awaiting Confirmation</Text>
          </View>
        </View>

        {/* What went wrong */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>
            What went wrong? <Text style={styles.required}>*</Text>
          </Text>
          {REASONS.map((r) => (
            <RadioOption
              key={r.id}
              title={r.title}
              subtitle={r.subtitle}
              selected={reason === r.id}
              onSelect={() => setReason(r.id)}
            />
          ))}
        </View>

        {/* Describe the issue */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>
            Describe the issue <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.textarea}
            value={description}
            onChangeText={(t) => setDescription(t.slice(0, 1000))}
            placeholder="Provide detailed information about what happened. Be specific about how the product differs from the listing."
            placeholderTextColor={COLORS.textSecondary}
            multiline
            numberOfLines={5}
          />
          <View style={styles.counterRow}>
            <Text style={styles.helperText}>
              Include specific details like size discrepancies, color
              differences, missing features, or damage descriptions
            </Text>
            <Text style={styles.counterText}>{description.length}/1000</Text>
          </View>
          {description.trim().length < 50 && (
            <View style={styles.minCharPill}>
              <Text style={styles.minCharText}>Minimum 50 characters required</Text>
            </View>
          )}
        </View>

        {/* Photo evidence */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardHeading}>
              Upload Photo Evidence <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.photoBadge}>
              <Text style={styles.photoBadgeText}>At least 2 photos required</Text>
            </View>
          </View>

          <View style={styles.uploadBox}>
            <View style={styles.uploadIconWrap}>
              <Feather name="camera" size={22} color={COLORS.textSecondary} />
            </View>
            <Text style={styles.uploadTitle}>Upload Photos</Text>
            <Text style={styles.uploadSubtitle}>Drag and drop or tap to select photos</Text>
            <View style={styles.uploadBtnRow}>
              <TouchableOpacity
                style={styles.cameraBtn}
                activeOpacity={0.85}
                onPress={() => handlePickPhotos(true)}
              >
                <Feather name="camera" size={14} color="#FFFFFF" />
                <Text style={styles.cameraBtnText}>Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.galleryBtn}
                activeOpacity={0.85}
                onPress={() => handlePickPhotos(false)}
              >
                <Feather name="image" size={14} color={COLORS.purple} />
                <Text style={styles.galleryBtnText}>Gallery</Text>
              </TouchableOpacity>
            </View>
          </View>

          {photos.length > 0 && (
            <View style={styles.thumbGrid}>
              {photos.map((uri) => (
                <View key={uri} style={styles.thumbWrap}>
                  <Image source={{ uri }} style={styles.thumbImage} />
                  <TouchableOpacity
                    style={styles.thumbRemove}
                    onPress={() => handleRemovePhoto(uri)}
                    hitSlop={6}
                  >
                    <Feather name="x" size={12} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          <Text style={styles.helperText}>
            Show clear photos of the issue - packaging, product tags,
            damage, or differences from listing. Maximum 5 photos, each up
            to 5MB.
          </Text>
        </View>

        {/* Video evidence */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Upload Video Evidence (Optional)</Text>
          <TouchableOpacity
            style={styles.videoBtn}
            activeOpacity={0.8}
            onPress={handlePickVideo}
          >
            <Feather name="video" size={16} color={COLORS.textPrimary} />
            <Text style={styles.videoBtnText}>
              {videoUri ? 'Video selected' : 'Upload Video'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.helperText}>
            Video can show functionality issues, damage, or product
            unboxing. Maximum 60 seconds.
          </Text>
        </View>

        {/* Resolution */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>What resolution are you seeking?</Text>
          <RadioOption
            title="Full refund"
            subtitle="Return product and get complete escrow refund"
            selected={resolution === 'full_refund'}
            onSelect={() => setResolution('full_refund')}
          />
          <RadioOption
            title="Partial refund"
            subtitle="Keep product but receive partial compensation"
            selected={resolution === 'partial_refund'}
            onSelect={() => setResolution('partial_refund')}
          >
            <TextInput
              style={styles.amountInput}
              value={partialAmount}
              onChangeText={setPartialAmount}
              placeholder="Enter amount (₦)"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="numeric"
            />
          </RadioOption>
          <RadioOption
            title="Replacement"
            subtitle="Vendor sends correct/undamaged product"
            selected={resolution === 'replacement'}
            onSelect={() => setResolution('replacement')}
          />
        </View>

        {/* Additional details collapsible */}
        <TouchableOpacity
          style={styles.collapseCard}
          activeOpacity={0.7}
          onPress={() => setShowAdditionalDetails((v) => !v)}
        >
          <Text style={styles.cardHeading}>Additional Details (Optional)</Text>
          <Feather
            name={showAdditionalDetails ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={COLORS.textSecondary}
          />
        </TouchableOpacity>
        {showAdditionalDetails && (
          <View style={styles.card}>
            <TextInput
              style={styles.textarea}
              value={additionalDetails}
              onChangeText={setAdditionalDetails}
              placeholder="Anything else you'd like the admin to know?"
              placeholderTextColor={COLORS.textSecondary}
              multiline
              numberOfLines={4}
            />
          </View>
        )}

        {/* Important info */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Important Information</Text>
          <View style={styles.infoBox}>
            {[
              'Admin decision is final and binding',
              'Both parties can upload evidence',
              'Typical resolution time: 3-5 business days',
              'False claims may result in account penalties',
            ].map((line) => (
              <View key={line} style={styles.bulletRow}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{line}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.checkboxRow}
            activeOpacity={0.7}
            onPress={() => setConfirmed((v) => !v)}
          >
            <View style={[styles.checkbox, confirmed && styles.checkboxChecked]}>
              {confirmed && <Feather name="check" size={12} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxText}>
              I confirm this information is accurate and I have supporting
              evidence
            </Text>
          </TouchableOpacity>
        </View>

        {/* Warning + info notices */}
        <View style={styles.warnBox}>
          <Feather name="alert-triangle" size={16} color={COLORS.warnText} />
          <Text style={styles.warnText}>
            Frivolous disputes may affect your account standing
          </Text>
        </View>
        <View style={styles.infoNoticeBox}>
          <Feather name="info" size={16} color={COLORS.infoText} />
          <Text style={styles.infoNoticeText}>
            Escrow remains frozen until admin resolution
          </Text>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cancelBtn}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.submitBtn, !isValid && styles.submitBtnDisabled]}
          activeOpacity={0.85}
          onPress={handleSubmit}
          disabled={!isValid}
        >
          <Text style={styles.submitBtnText}>Submit Dispute</Text>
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
    backgroundColor: COLORS.card,
    paddingTop: Constants.statusBarHeight,
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  scrollContent: { padding: 16, paddingBottom: 24 },
  banner: {
    backgroundColor: COLORS.purple,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  bannerIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  bannerTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginBottom: 6 },
  bannerSubtitle: { fontSize: 12, color: '#E7E0FA', lineHeight: 18 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  cardHeading: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  required: { color: COLORS.warnText },
  orderRow: { flexDirection: 'row', gap: 12 },
  orderImage: { width: 64, height: 64, borderRadius: 10 },
  orderTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  vendorRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  vendorAvatar: { width: 16, height: 16, borderRadius: 8 },
  vendorName: { fontSize: 12, color: COLORS.textSecondary },
  orderId: { fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  orderPrice: { fontSize: 14, fontWeight: '700', color: COLORS.purple, marginTop: 2 },
  orderStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  escrowBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.successBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  escrowBadgeText: { fontSize: 11, fontWeight: '600', color: COLORS.success },
  awaitingText: { fontSize: 12, color: COLORS.textSecondary },
  radioRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 10 },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  radioCircleSelected: { borderColor: COLORS.purple },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.purple },
  radioTextWrap: { flex: 1 },
  radioTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  radioSubtitle: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  textarea: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 13,
    color: COLORS.textPrimary,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 8,
    gap: 8,
  },
  helperText: { fontSize: 11, color: COLORS.textSecondary, flex: 1, lineHeight: 16 },
  counterText: { fontSize: 11, color: COLORS.textSecondary },
  minCharPill: {
    backgroundColor: COLORS.background,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginTop: 8,
  },
  minCharText: { fontSize: 12, color: COLORS.textSecondary },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  photoBadge: {
    backgroundColor: '#FFF0EA',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  photoBadgeText: { fontSize: 10, fontWeight: '600', color: COLORS.primary },
  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  uploadIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  uploadTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  uploadSubtitle: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2, marginBottom: 14 },
  uploadBtnRow: { flexDirection: 'row', gap: 10 },
  cameraBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.purple,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  cameraBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  galleryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.purple,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  galleryBtnText: { color: COLORS.purple, fontSize: 12, fontWeight: '600' },
  thumbGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 12 },
  thumbWrap: { position: 'relative' },
  thumbImage: { width: 80, height: 80, borderRadius: 10 },
  thumbRemove: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.warnText,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.background,
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 10,
  },
  videoBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.textPrimary },
  amountInput: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: COLORS.textPrimary,
    marginLeft: 30,
    marginBottom: 8,
  },
  collapseCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoBox: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
  bulletDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: COLORS.purple,
    marginTop: 6,
  },
  bulletText: { fontSize: 12, color: COLORS.textSecondary, flex: 1, lineHeight: 17 },
  checkboxRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxChecked: { backgroundColor: COLORS.purple, borderColor: COLORS.purple },
  checkboxText: { fontSize: 13, color: COLORS.textPrimary, flex: 1, lineHeight: 18 },
  warnBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.warnBg,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  warnText: { fontSize: 12, color: COLORS.warnText, flex: 1, fontWeight: '600' },
  infoNoticeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.infoBg,
    borderRadius: 10,
    padding: 12,
  },
  infoNoticeText: { fontSize: 12, color: COLORS.infoText, flex: 1, fontWeight: '600' },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelBtnText: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
  submitBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitBtnDisabled: { backgroundColor: COLORS.disabledBtn },
  submitBtnText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
});

export default RaiseDisputeScreen;