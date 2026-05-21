import { useState } from 'react';
import { Search, MoreVertical, Settings, Users } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { ChatListItem } from './ChatListItem';
import { ChatListSkeleton } from './ChatListSkeleton';
import { currentUser, type Chat } from '@/data/mockData';

interface ChatSidebarProps {
  chats: Chat[];
  selectedChatId: string | null;
  onSelectChat: (id: string) => void;
  onOpenSettings: () => void;
}

export function ChatSidebar({ chats, selectedChatId, onSelectChat, onOpenSettings }: ChatSidebarProps) {
  const [search, setSearch] = useState('');
  const [loading] = useState(false);

  const filtered = chats.filter(c =>
    c.user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-card border-r border-border">
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-3">
          <img src={currentUser.avatar} alt="Me" className="w-10 h-10 rounded-full object-cover" />
          <h2 className="font-bold text-lg text-foreground">Chats</h2>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 rounded-full hover:bg-sidebar-hover transition-colors" title="New Group">
            <Users className="w-5 h-5 text-muted-foreground" />
          </button>
          <button onClick={onOpenSettings} className="p-2 rounded-full hover:bg-sidebar-hover transition-colors" title="Settings">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="p-2 rounded-full hover:bg-sidebar-hover transition-colors">
            <MoreVertical className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 py-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search or start new chat"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
          />
        </div>
      </div>

      {/* Status */}
      <StatusBar />

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {loading ? (
          <ChatListSkeleton />
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3">
              <Search className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm text-center">No chats found</p>
          </div>
        ) : (
          filtered.map(chat => (
            <ChatListItem
              key={chat.id}
              chat={chat}
              isActive={chat.id === selectedChatId}
              onClick={() => onSelectChat(chat.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
