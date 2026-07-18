export type NotificationType =
  | 'order_delivered'
  | 'auto_release'
  | 'flash_sale'
  | 'order_shipped'
  | 'escrow_released'
  | 'voucher';

export type TabType = 'All' | 'Orders' | 'Escrow' | 'Promo';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timeAgo: string;
  isRead: boolean;
  tag?: string;        
  actionLabel?: string; 
  tabCategory: TabType;
}