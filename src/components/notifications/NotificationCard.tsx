import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Notification } from '../../types/notifications';

interface Props {
  item: Notification;
}

const getIconConfig = (type: Notification['type']) => {
  switch (type) {
    case 'order_delivered':
      return { name: 'checkmark-circle', color: '#22C55E', library: 'Ionicons' };
    case 'auto_release':
      return { name: 'warning', color: '#F97316', library: 'Ionicons' };
    case 'flash_sale':
      return { name: 'pricetag', color: '#F97316', library: 'Ionicons' };
    case 'order_shipped':
      return { name: 'cube', color: '#3B82F6', library: 'Ionicons' };
    case 'escrow_released':
      return { name: 'shield-checkmark', color: '#22C55E', library: 'Ionicons' };
    case 'voucher':
      return { name: 'gift', color: '#F97316', library: 'Ionicons' };
    default:
      return { name: 'notifications', color: '#6B7280', library: 'Ionicons' };
  }
};

const getBorderColor = (type: Notification['type']) => {
  switch (type) {
    case 'order_delivered':
    case 'escrow_released':
      return '#22C55E';
    case 'auto_release':
    case 'flash_sale':
    case 'voucher':
      return '#F97316';
    case 'order_shipped':
      return '#3B82F6';
    default:
      return '#6B7280';
  }
};

const getActionButtonStyle = (type: Notification['type']) => {
  switch (type) {
    case 'order_delivered':
      return { backgroundColor: '#22C55E', borderWidth: 0 };
    case 'auto_release':
      return { backgroundColor: '#F97316', borderWidth: 0 };
    case 'flash_sale':
      return { backgroundColor: '#22C55E', borderWidth: 0 };
    default:
      return { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#D1D5DB' };
  }
};

const getActionTextStyle = (type: Notification['type']) => {
  switch (type) {
    case 'order_delivered':
    case 'auto_release':
    case 'flash_sale':
      return { color: '#FFFFFF' };
    default:
      return { color: '#374151' };
  }
};

const getTagStyle = (type: Notification['type']) => {
  switch (type) {
    case 'auto_release':
      return { backgroundColor: '#FFF7ED', borderColor: '#042a7b' };
    case 'flash_sale':
      return { backgroundColor: '#FFF7ED', borderColor: '#042a7b' };
    default:
      return { backgroundColor: '#F3F4F6', borderColor: '#042a7b' };
  }
};

const NotificationCard: React.FC<Props> = ({ item }) => {
  const iconConfig = getIconConfig(item.type);
  const borderColor = getBorderColor(item.type);

  return (
    <View style={[styles.card, !item.isRead && styles.unreadCard]}>
      {/* Left colored border */}
      <View style={[styles.leftBorder, { backgroundColor: borderColor }]} />

      {/* Icon */}
      <View style={styles.iconContainer}>
        <Ionicons
          name={iconConfig.name as any}
          size={22}
          color={iconConfig.color}
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>

        {/* Tag (if exists) */}
        {item.tag && (
          <View style={[styles.tag, getTagStyle(item.type)]}>
            <Text style={styles.tagText}>{item.tag}</Text>
          </View>
        )}

        {/* Footer: time + action button */}
        <View style={styles.footer}>
          <Text style={styles.timeAgo}>{item.timeAgo}</Text>
          {item.actionLabel && (
            <TouchableOpacity
              style={[styles.actionButton, getActionButtonStyle(item.type)]}
            >
              <Text style={[styles.actionText, getActionTextStyle(item.type)]}>
                {item.actionLabel}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  unreadCard: {
    backgroundColor: '#FAFAFA',
  },
  leftBorder: {
    width: 4,
    height:30,
  },
  iconContainer: {
    padding: 12,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 14,
  },
  content: {
    flex: 1,
    paddingVertical: 12,
    paddingRight: 12,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 6,
  },
  tag: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 11,
    color: '#F97316',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeAgo: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  actionButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default NotificationCard;