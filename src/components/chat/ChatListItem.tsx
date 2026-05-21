import { type Chat } from '@/data/mockData';

interface ChatListItemProps {
  chat: Chat;
  isActive: boolean;
  onClick: () => void;
}

export function ChatListItem({ chat, isActive, onClick }: ChatListItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 transition-colors hover:bg-sidebar-hover ${
        isActive ? 'bg-sidebar-hover' : ''
      }`}
    >
      <div className="relative flex-shrink-0">
        <img
          src={chat.user.avatar}
          alt={chat.user.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        {chat.user.status === 'online' && (
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-status-online border-2 border-card" />
        )}
      </div>

      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-foreground truncate">{chat.user.name}</h3>
          <span className={`text-[11px] flex-shrink-0 ${chat.unreadCount > 0 ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
            {chat.lastMessageTime}
          </span>
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <p className="text-xs text-muted-foreground truncate pr-2">
            {chat.user.status === 'typing' ? (
              <span className="text-primary italic">typing...</span>
            ) : (
              chat.lastMessage
            )}
          </p>
          {chat.unreadCount > 0 && (
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-unread text-primary-foreground text-[10px] font-bold flex items-center justify-center">
              {chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
