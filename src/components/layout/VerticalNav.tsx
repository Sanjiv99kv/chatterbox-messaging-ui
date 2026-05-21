import { MessageSquare, Phone, CircleDot, Users, Settings } from 'lucide-react';

export type NavTab = 'chats' | 'calls' | 'status' | 'communities' | 'settings';

interface VerticalNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

const navItems: { tab: NavTab; icon: typeof MessageSquare; label: string }[] = [
  { tab: 'chats', icon: MessageSquare, label: 'Chats' },
  { tab: 'calls', icon: Phone, label: 'Calls' },
  { tab: 'status', icon: CircleDot, label: 'Status' },
  { tab: 'communities', icon: Users, label: 'Communities' },
];

export function VerticalNav({ activeTab, onTabChange }: VerticalNavProps) {
  return (
    <div className="w-[60px] flex-shrink-0 bg-card border-r border-border flex flex-col items-center py-3 h-full">
      {/* Top nav icons */}
      <div className="flex flex-col items-center gap-1 flex-1">
        {navItems.map(({ tab, icon: Icon, label }) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            title={label}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
              activeTab === tab
                ? 'bg-primary/15 text-primary'
                : 'text-muted-foreground hover:bg-sidebar-hover'
            }`}
          >
            <Icon className="w-5 h-5" />
          </button>
        ))}
      </div>

      {/* Bottom settings */}
      <button
        onClick={() => onTabChange('settings')}
        title="Settings"
        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
          activeTab === 'settings'
            ? 'bg-primary/15 text-primary'
            : 'text-muted-foreground hover:bg-sidebar-hover'
        }`}
      >
        <Settings className="w-5 h-5" />
      </button>
    </div>
  );
}
