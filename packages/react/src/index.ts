// Provider & utilities
export { MeayarProvider, useDirection, withNumbering, type MeayarProviderProps, type Theme, type FontMode } from './provider/MeayarProvider';
export { Icon, type IconProps, type RemixIcon } from './components/Icon/Icon';

// Actions
export { Button, type ButtonProps, type ButtonSize, type ButtonColor, type ButtonHierarchy } from './components/Button/Button';
export { Link, type LinkProps } from './components/Link/Link';

// Forms
export { TextField, type TextFieldProps } from './components/TextField/TextField';
export {
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  Switch,
  type CheckboxProps,
  type CheckboxGroupProps,
  type RadioProps,
  type RadioGroupProps,
  type SwitchProps,
} from './components/FormControl/FormControl';

// Feedback & display
export { Alert, type AlertProps } from './components/Alert/Alert';
export { Spinner, type SpinnerProps } from './components/Spinner/Spinner';
export { Tag, type TagProps, type TagColor } from './components/Tag/Tag';
export { Avatar, type AvatarProps, type AvatarSize } from './components/Avatar/Avatar';
export { Tooltip, type TooltipProps } from './components/Tooltip/Tooltip';
export { Divider, type DividerProps } from './components/Divider/Divider';

// Batch 2
export { Select, SelectItem, type SelectProps, type SelectItemProps } from './components/Select/Select';
export { Tabs, TabList, Tab, TabPanel, type TabsProps, type TabProps } from './components/Tabs/Tabs';
export { Modal, ModalTrigger, type ModalProps } from './components/Modal/Modal';
export { Accordion, AccordionItem, type AccordionProps, type AccordionItemProps } from './components/Accordion/Accordion';
export { Breadcrumbs, type BreadcrumbsProps, type BreadcrumbItem } from './components/Breadcrumbs/Breadcrumbs';
export { Pagination, pageRange, type PaginationProps } from './components/Pagination/Pagination';
export { Progress, type ProgressProps } from './components/Progress/Progress';
export { Skeleton, type SkeletonProps } from './components/Skeleton/Skeleton';
export { Toaster, toast, type ToasterProps, type ToastOptions, type ToastType } from './components/Toast/Toast';
export { OTPInput, type OTPInputProps } from './components/OTPInput/OTPInput';
export { DropdownMenu, MenuItem, MenuSeparator, type DropdownMenuProps, type MenuItemProps } from './components/DropdownMenu/DropdownMenu';
export { Stepper, type StepperProps, type Step } from './components/Stepper/Stepper';
export { EmptyState, type EmptyStateProps } from './components/EmptyState/EmptyState';
export { Card, type CardProps } from './components/Card/Card';
export { Table, TableHeader, Column, TableBody, Row, Cell, type TableProps, type ColumnProps, type CellProps } from './components/Table/Table';

// Batch 3
export { DatePicker, Calendar, type DatePickerProps, type CalendarProps } from './components/DatePicker/DatePicker';
export { FileUpload, FileItem, formatBytes, type FileUploadProps, type FileItemProps } from './components/FileUpload/FileUpload';
export { Slider, type SliderProps } from './components/Slider/Slider';
export { Rating, type RatingProps } from './components/Rating/Rating';
export { Drawer, DrawerTrigger, type DrawerProps } from './components/Drawer/Drawer';
export { ButtonGroup, ButtonGroupItem, type ButtonGroupProps, type ButtonGroupItemProps } from './components/ButtonGroup/ButtonGroup';
export { ServiceCard, type ServiceCardProps } from './components/ServiceCard/ServiceCard';
export { Document, type DocumentProps } from './components/Document/Document';
export { Stat, type StatProps } from './components/Stat/Stat';
export { OfficialBanner, type OfficialBannerProps } from './components/OfficialBanner/OfficialBanner';

// Batch 4
export { Badge, type BadgeProps } from './components/Badge/Badge';
export { Popover, PopoverTrigger, type PopoverProps } from './components/Popover/Popover';
export { Navbar, type NavbarProps, type NavItem } from './components/Navbar/Navbar';
export { LanguageSwitcher, type LanguageSwitcherProps, type Language } from './components/LanguageSwitcher/LanguageSwitcher';
export { Header, type HeaderProps } from './components/Header/Header';
export { Footer, type FooterProps, type FooterColumn, type SocialNetwork } from './components/Footer/Footer';
export { SideNavigation, type SideNavigationProps, type SideNavItem, type SideNavSection } from './components/SideNavigation/SideNavigation';
export { PageFeedback, type PageFeedbackProps, type PageFeedbackResult, type PageFeedbackState } from './components/PageFeedback/PageFeedback';
export { CookieConsent, type CookieConsentProps, type CookieChoice } from './components/CookieConsent/CookieConsent';
export {
  AccessibilityToolbar,
  applyA11ySettings,
  DEFAULT_A11Y_SETTINGS,
  type AccessibilityToolbarProps,
  type A11ySettings,
} from './components/AccessibilityToolbar/AccessibilityToolbar';
