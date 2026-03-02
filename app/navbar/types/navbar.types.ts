export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  className?: string;
}

export interface NavMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
}