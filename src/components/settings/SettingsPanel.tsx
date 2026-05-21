import { ArrowLeft, Camera, Moon, Sun, Bell, Lock, HelpCircle, LogOut } from 'lucide-react';
import { currentUser } from '@/data/mockData';

interface SettingsPanelProps {
  onBack: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onLogout: () => void;
}

export function SettingsPanel({ onBack, darkMode, onToggleDark, onLogout }: SettingsPanelProps) {
  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="px-4 py-3 flex items-center gap-3 border-b border-border">
        <button onClick={onBack} className="p-1 rounded-full hover:bg-sidebar-hover transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="font-bold text-lg text-foreground">Settings</h2>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Profile */}
        <div className="p-6 flex flex-col items-center border-b border-border">
          <div className="relative mb-4">
            <img src={currentUser.avatar} alt="Me" className="w-24 h-24 rounded-full object-cover" />
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center border-2 border-card">
              <Camera className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>
          <h3 className="font-semibold text-foreground text-lg">Your Name</h3>
          <p className="text-muted-foreground text-sm">+1 234 567 8900</p>
        </div>

        {/* Options */}
        <div className="py-2">
          {[
            { icon: darkMode ? Sun : Moon, label: darkMode ? 'Light Mode' : 'Dark Mode', action: onToggleDark },
            { icon: Bell, label: 'Notifications', action: () => {} },
            { icon: Lock, label: 'Privacy', action: () => {} },
            { icon: HelpCircle, label: 'Help', action: () => {} },
          ].map(({ icon: Icon, label, action }) => (
            <button
              key={label}
              onClick={action}
              className="w-full flex items-center gap-4 px-6 py-4 hover:bg-sidebar-hover transition-colors"
            >
              <Icon className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-foreground">{label}</span>
            </button>
          ))}

          <div className="border-t border-border mt-2 pt-2">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-4 px-6 py-4 hover:bg-sidebar-hover transition-colors"
            >
              <LogOut className="w-5 h-5 text-destructive" />
              <span className="text-sm text-destructive font-medium">Log out</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
