import { Notification } from '../../types/notifications';

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'order_delivered',
    title: 'Order Delivered - Order #CS2024001',
    description:
      'Your order of iPhone 15 Pro Max from TechWorld Lagos has been delivered to your address',
    timeAgo: '3 hours ago',
    isRead: false,
    actionLabel: 'Confirm Delivery',
    tabCategory: 'Orders',
  },
  {
    id: '2',
    type: 'auto_release',
    title: 'Auto-Release Warning - Order #CS2024002',
    description:
      'Order auto-releases in 2 days - confirm delivery or report any issues',
    timeAgo: '6 hours ago',
    isRead: false,
    tag: 'Auto-releases in 2 days',
    actionLabel: 'Confirm Now',
    tabCategory: 'Orders',
  },
  {
    id: '3',
    type: 'flash_sale',
    title: 'Flash Sale: 20% off Electronics!',
    description:
      'Limited time offer on all electronics - Today Only! Save big on phones, laptops, and gadgets',
    timeAgo: 'Yesterday',
    isRead: false,
    tag: 'Expires in 5 hours',
    actionLabel: 'Shop Now',
    tabCategory: 'Promo',
  },
  {
    id: '4',
    type: 'order_shipped',
    title: 'Order Shipped - Order #CS2024003',
    description:
      'Your order of Samsung Galaxy Buds from AudioHub has been shipped and is on the way',
    timeAgo: '3 days ago',
    isRead: true,
    actionLabel: 'Track Order',
    tabCategory: 'Orders',
  },
  {
    id: '5',
    type: 'escrow_released',
    title: 'Escrow Released - Order #CS2024004',
    description: '₦15,500 has been successfully released to vendor TechWorld Lagos',
    timeAgo: '1 week ago',
    isRead: true,
    actionLabel: 'View Details',
    tabCategory: 'Escrow',
  },
  {
    id: '6',
    type: 'voucher',
    title: "You've unlocked a ₦500 voucher!",
    description: 'Spend ₦50,000 or more to activate your reward voucher',
    timeAgo: '2 weeks ago',
    isRead: true,
    actionLabel: 'View Vouchers',
    tabCategory: 'Promo',
  },
];