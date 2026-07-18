// ConfirmModal.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const COLORS = {
  primary: '#FF6B35',
  overlay: 'rgba(0,0,0,0.45)',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#8A8A8E',
  success: '#2FB170',
  successBg: '#EAF7EF',
  warnBg: '#FFF3EC',
};

type ModalVariant = 'logout' | 'success';

interface ConfirmModalProps {
  visible: boolean;
  variant: ModalVariant;
  title: string;
  subtitle: string;
  onClose: () => void;
  onConfirm?: () => void;
  confirmLabel?: string;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  visible,
  variant,
  title,
  subtitle,
  onClose,
  onConfirm,
  confirmLabel = 'Ok',
}) => {
  const handleConfirm = () => {
    onConfirm?.();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.card}>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={onClose}
                hitSlop={10}
              >
                <Feather name="x" size={16} color={COLORS.textSecondary} />
              </TouchableOpacity>

              <View
                style={[
                  styles.iconWrap,
                  {
                    backgroundColor:
                      variant === 'success' ? COLORS.successBg : COLORS.warnBg,
                  },
                ]}
              >
                {variant === 'success' ? (
                  <Feather name="check" size={28} color={COLORS.success} />
                ) : (
                  <Text style={styles.emoji}>😢</Text>
                )}
              </View>

              <Text style={styles.title}>{title}</Text>
              <Text style={styles.subtitle}>{subtitle}</Text>

              <TouchableOpacity
                style={styles.confirmBtn}
                activeOpacity={0.85}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmBtnText}>{confirmLabel}</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#F2F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 14,
  },
  emoji: {
    fontSize: 26,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 18,
    lineHeight: 18,
  },
  confirmBtn: {
    width: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  confirmBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default ConfirmModal;