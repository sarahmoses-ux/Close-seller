import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  LayoutChangeEvent,
} from 'react-native';
import { TabType } from '../../types/notifications';

interface Props {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  counts: Record<TabType, number>;
}

const TABS: TabType[] = ['All', 'Orders', 'Escrow', 'Promo'];

// ─── Fixed dimensions ────────────────────────────────────────────────
const TAB_HEIGHT = 36;
const TAB_WIDTH = 90;        // Every tab: same fixed pixel width, always
const BADGE_SIZE = 18;       // Badge is a fixed square → circle
const TAB_GAP = 8;
const TAB_H_PADDING = 16;
// ─────────────────────────────────────────────────────────────────────

const NotificationTabs: React.FC<Props> = ({
  activeTab,
  onTabChange,
  counts,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      // Prevent scroll-view itself from re-measuring on tab change
      scrollEventThrottle={0}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab;
        const count = counts[tab] ?? 0;

        return (
          <TouchableOpacity
            key={tab}
            onPress={() => onTabChange(tab)}
            activeOpacity={0.85}
            // ─── FIXED box — never changes ───────────────────────────
            style={[
              styles.tab,
              isActive ? styles.tabActive : styles.tabInactive,
            ]}
          >
            {/*
             * Inner row with fixed width ensures the content inside
             * never pushes the outer box wider or narrower.
             */}
            <View style={styles.tabInner}>
              {/* Label — rendered with the SAME font weight always.
                  We simulate bold by overlaying an invisible bold copy
                  so the measured width never changes.               */}
              <View style={styles.labelWrapper}>
                {/* Invisible bold copy — holds the maximum width */}
                <Text
                  style={[styles.tabLabel, styles.tabLabelBold, styles.invisible]}
                  aria-hidden
                >
                  {tab}
                </Text>
                {/* Visible label — sits on top via absolute position */}
                <Text
                  style={[
                    styles.tabLabel,
                    styles.tabLabelAbsolute,
                    isActive ? styles.tabLabelActive : styles.tabLabelInactive,
                  ]}
                  numberOfLines={1}
                >
                  {tab}
                </Text>
              </View>

              {/* Badge — ALWAYS rendered, ALWAYS same size.
                  Only opacity changes. Width never changes.         */}
              <View
                style={[
                  styles.badge,
                  isActive ? styles.badgeActive : styles.badgeInactive,
                  count === 0 && styles.badgeHidden,
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    isActive ? styles.badgeTextActive : styles.badgeTextInactive,
                  ]}
                  numberOfLines={1}
                >
                  {count > 0 ? String(count) : ''}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    flexGrow: 0,          // scroll view itself never expands
    flexShrink: 0,
  },

  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: TAB_H_PADDING,
    paddingVertical: 10,
    gap: TAB_GAP,
  },

  // ─── Tab outer box
  tab: {
    // FIXED dimensions — hardcoded, never derived from content
    width: TAB_WIDTH,
    height: TAB_HEIGHT,
    borderRadius: TAB_HEIGHT / 2,

    // Remove ALL conditional spacing
    // No padding here — padding is on tabInner so outer size is stable
    overflow: 'hidden',

    // Alignment
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabActive: {
    backgroundColor: '#042a7b',
  },

  tabInactive: {
    backgroundColor: '#F3F4F6',
  },

  // ─── Inner row (label + badge) ─────────────────────────────────────
  tabInner: {
    // Same fixed width as the outer tab minus visual padding
    width: TAB_WIDTH - 20,   // 10px breathing room each side
    height: TAB_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    // NO padding, NO margin — dimensions are baked in
  },

  // ─── Label ─────────────────────────────────────────────────────────
  labelWrapper: {
    // Shrink to fit but never grow past available space
    flexShrink: 1,
    flexGrow: 0,
    position: 'relative',   // anchor for absolute child
  },

  tabLabel: {
    fontSize: 13,
    includeFontPadding: false,  // Android: remove extra padding
    textAlignVertical: 'center',
  },

  tabLabelBold: {
    // Bold copy — holds maximum possible width so layout never shifts
    fontWeight: '700',
  },

  tabLabelAbsolute: {
    // Sits exactly on top of the invisible bold copy
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  invisible: {
    opacity: 0,   // invisible but STILL takes up layout space
  },

  tabLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  tabLabelInactive: {
    color: '#6B7280',
    fontWeight: '500',
  },

  // ─── Badge ─────────────────────────────────────────────────────────
  badge: {
    // Fixed square that clips to a circle — NEVER changes size
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,   
    flexGrow: 0,     
    
  },

  badgeActive: {
    backgroundColor: '#FFFFFF',
  },

  badgeInactive: {
    backgroundColor: '#D1D5DB',
  },

  badgeHidden: {

    opacity: 0,
  },

  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    includeFontPadding: false,
  },

  badgeTextActive: {
    color: '#111827',
  },

  badgeTextInactive: {
    color: '#4B5563',
  },
});

export default NotificationTabs;