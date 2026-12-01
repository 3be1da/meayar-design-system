import { Breadcrumbs } from '@meayar/react';

export default function BreadcrumbsDemo() {
  return (
    <Breadcrumbs
      items={[
        { label: 'الرئيسية', href: '#' },
        { label: 'الخدمات', href: '#services' },
        { label: 'الأحوال المدنية', href: '#civil' },
        { label: 'تجديد البطاقة الشخصية' },
      ]}
    />
  );
}
