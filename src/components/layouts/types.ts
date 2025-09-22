export interface IBranchOption {
  value: number;
  label: string;
  logo?: string;
}

export interface BranchSelectorProps {
  selectedBranch: number | '';
  setSelectedBranch: (value: number | '') => void;
  open: boolean;
}
export interface SidebarItemBottom {
  open: boolean;
  currentPath: string;
}
export interface NavItem {
  text: string;
  icon: React.ReactNode;
  tabKey: string;
  url?: string;
  subItems?: NavItem[];
}
