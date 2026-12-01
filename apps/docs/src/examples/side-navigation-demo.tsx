import { useState } from 'react';
import { SideNavigation } from '@meayar/react';
import {
  RiDashboardLine,
  RiFileList3Line,
  RiFolderLine,
  RiNotification3Line,
  RiMoneyDollarCircleLine,
  RiUser3Line,
  RiSettings3Line,
  RiLogoutBoxRLine,
} from '@remixicon/react';

export default function SideNavigationDemo() {
  const [current, setCurrent] = useState('dashboard');
  return (
    <div style={{ height: 600, display: 'flex', width: '100%', justifyContent: 'center' }}>
      <SideNavigation
        aria-label="بوابة المواطن"
        currentId={current}
        onAction={setCurrent}
        sections={[
          {
            label: 'الرئيسية',
            items: [
              { id: 'dashboard', label: 'لوحة التحكم', icon: RiDashboardLine },
              { id: 'requests', label: 'طلباتي', icon: RiFileList3Line, badge: 34, badgeLabel: '34 تحديثاً جديداً' },
              { id: 'documents', label: 'الوثائق', icon: RiFolderLine },
              { id: 'notifications', label: 'الإشعارات', icon: RiNotification3Line, badge: 5, badgeLabel: '5 إشعارات غير مقروءة' },
              { id: 'payments', label: 'المدفوعات', icon: RiMoneyDollarCircleLine, isDisabled: true },
            ],
          },
          {
            label: 'الحساب',
            items: [
              { id: 'profile', label: 'الملف الشخصي', icon: RiUser3Line },
              { id: 'settings', label: 'الإعدادات', icon: RiSettings3Line },
              { id: 'logout', label: 'تسجيل الخروج', icon: RiLogoutBoxRLine },
            ],
          },
        ]}
      />
    </div>
  );
}
