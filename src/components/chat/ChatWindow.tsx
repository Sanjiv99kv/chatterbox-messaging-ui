import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Smile, Paperclip, Send, Image, FileText, Mic } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { MessagesSkeleton } from './MessagesSkeleton';
import { type Chat } from '@/data/mockData';

interface ChatWindowProps {
  chat: Chat;
  onBack: () => void;
  onSendMessage: (chatId: string, text: string) => void;
  onStartCall: (type: 'voice' | 'video') => void;
}

export function ChatWindow({ chat, onBack, onSendMessage, onStartCall }: ChatWindowProps) {
  const [message, setMessage] = useState('');
  const [showAttach, setShowAttach] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages]);

  const handleSend = () => {
    if (!message.trim()) return;
    onSendMessage(chat.id, message.trim());
    setMessage('');
  };

  const statusText = chat.user.status === 'online'
    ? 'online'
    : chat.user.status === 'typing'
    ? 'typing...'
    : `last seen ${chat.user.lastSeen || 'recently'}`;

  return (
    <div className="h-full flex flex-col bg-chat-bg">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-chat-header border-b border-border shadow-sm">
        <button onClick={onBack} className="lg:hidden p-1 rounded-full hover:bg-sidebar-hover transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <img src={chat.user.avatar} alt={chat.user.name} className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-foreground truncate">{chat.user.name}</h3>
          <p className={`text-xs ${chat.user.status === 'online' || chat.user.status === 'typing' ? 'text-primary' : 'text-muted-foreground'}`}>
            {statusText}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => onStartCall('video')} className="p-2 rounded-full hover:bg-sidebar-hover transition-colors">
            <Video className="w-5 h-5 text-muted-foreground" />
          </button>
          <button onClick={() => onStartCall('voice')} className="p-2 rounded-full hover:bg-sidebar-hover transition-colors">
            <Phone className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="p-2 rounded-full hover:bg-sidebar-hover transition-colors">
            <MoreVertical className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-4 py-3">
        {chat.messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-3 py-3 bg-chat-panel border-t border-border relative">
        {showAttach && (
          <div className="absolute bottom-full left-3 mb-2 bg-card rounded-xl shadow-xl border border-border p-2 flex gap-1">
            {[
              { icon: Image, label: 'Photo', color: 'text-primary' },
              { icon: FileText, label: 'Document', color: 'text-blue-500' },
            ].map(({ icon: Icon, label, color }) => (
              <button key={label} className="flex flex-col items-center gap-1 p-3 rounded-lg hover:bg-sidebar-hover transition-colors">
                <Icon className={`w-5 h-5 ${color}`} />
                <span className="text-[10px] text-muted-foreground">{label}</span>
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-sidebar-hover transition-colors">
            <Smile className="w-5 h-5 text-muted-foreground" />
          </button>
          <button
            onClick={() => setShowAttach(!showAttach)}
            className="p-2 rounded-full hover:bg-sidebar-hover transition-colors"
          >
            <Paperclip className="w-5 h-5 text-muted-foreground" />
          </button>
          <input
            type="text"
            placeholder="Type a message"
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            className="flex-1 py-2.5 px-4 rounded-xl bg-secondary text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
          />
          {message.trim() ? (
            <button onClick={handleSend} className="p-2.5 rounded-full bg-primary hover:opacity-90 transition-opacity">
              <Send className="w-5 h-5 text-primary-foreground" />
            </button>
          ) : (
            <button className="p-2.5 rounded-full hover:bg-sidebar-hover transition-colors">
              <Mic className="w-5 h-5 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
