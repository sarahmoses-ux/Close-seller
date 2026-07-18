import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Notification, TabType } from '../../types/notifications';
import { mockNotifications } from './data';
import NotificationCard from '../../components/notifications/NotificationCard';
import NotificationTabs from '../../components/notifications/NotificationTabs';
import EmptyNotifications from '../../components/notifications/EmptyNotifications';

const NotificationsScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('All');
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  // Filter notifications by tab
  const filteredNotifications = useMemo(() => {
    if (activeTab === 'All') return notifications;
    return notifications.filter((n) => n.tabCategory === activeTab);
  }, [activeTab, notifications]);

  // Count unread per tab
  const counts = useMemo(() => {
    const result: Record<TabType, number> = { All: 0, Orders: 0, Escrow: 0, Promo: 0 };
    notifications.forEach((n) => {
      if (!n.isRead) {
        result['All'] += 1;
        result[n.tabCategory] += 1;
      }
    });
    return result;
  }, [notifications]);

  const unreadCount = filteredNotifications.filter((n) => !n.isRead).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {notifications.length === 0 ? (
        <EmptyNotifications />
      ) : (
        <>
          {/* Tabs */}
          <NotificationTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            counts={counts}
          />

          {/* Unread count + Mark all read */}
          {unreadCount > 0 && (
            <View style={styles.subHeader}>
              <Text style={styles.unreadText}>{unreadCount} unread notifications</Text>
              <TouchableOpacity onPress={handleMarkAllRead}>
                <Text style={styles.markAllRead}>Mark all read</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Notifications List */}
          <FlatList
            data={filteredNotifications}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <NotificationCard item={item} />}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<EmptyNotifications />}
          />
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  unreadText: {
    fontSize: 13,
    color: '#6B7280',
  },
  markAllRead: {
    fontSize: 13,
    color: '#22C55E',
    fontWeight: '600',
  },
  listContent: {
    paddingVertical: 8,
    paddingBottom: 30,
  },
});

export default NotificationsScreen;