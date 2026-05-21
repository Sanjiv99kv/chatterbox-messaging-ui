import { useState } from 'react';
import { ChatSidebar } from './ChatSidebar';
import { ChatWindow } from './ChatWindow';
import { EmptyChat } from './EmptyChat';
import { SettingsPanel } from '../settings/SettingsPanel';
import { CallScreen } from '../call/CallScreen';
import { CallHistory } from '../call/CallHistory';
import { VerticalNav, type NavTab } from '../layout/VerticalNav';
import { type Chat } from '@/data/mockData';

interface ChatLayoutProps {
  chats: Chat[];
  selectedChat: Chat | null;
  selectedChatId: string | null;
  showMobileChat: boolean;
  onSelectChat: (id: string) => void;
  onBack: () => void;
  onSendMessage: (chatId: string, text: string) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onLogout: () => void;
  callState: { type: 'voice' | 'video'; incoming: boolean; user: Chat['user'] } | null;
  onStartCall: (type: 'voice' | 'video') => void;
  onEndCall: () => void;
}

export function ChatLayout({
  chats, selectedChat, selectedChatId, showMobileChat,
  onSelectChat, onBack, onSendMessage,
  darkMode, onToggleDark, onLogout,
  callState, onStartCall, onEndCall,
}: ChatLayoutProps) {
  const [activeTab, setActiveTab] = useState<NavTab>('chats');

  if (callState) {
    return (
      <div className="h-screen">
        <CallScreen user={callState.user} type={callState.type} incoming={callState.incoming} onEnd={onEndCall} />
      </div>
    );
  }

  const renderSidebarContent = () => {
    switch (activeTab) {
      case 'settings':
        return (
          <SettingsPanel
            onBack={() => setActiveTab('chats')}
            darkMode={darkMode}
            onToggleDark={onToggleDark}
            onLogout={onLogout}
          />
        );
      case 'calls':
        return <CallHistory />;
      case 'chats':
      default:
        return (
          <ChatSidebar
            chats={chats}
            selectedChatId={selectedChatId}
            onSelectChat={onSelectChat}
            onOpenSettings={() => setActiveTab('settings')}
          />
        );
    }
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Vertical Nav - hidden on mobile when chat is open */}
      <div className={`${showMobileChat ? 'hidden lg:flex' : 'flex'}`}>
        <VerticalNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Sidebar Panel */}
      <div className={`w-full lg:w-[350px] xl:w-[380px] flex-shrink-0 ${showMobileChat ? 'hidden lg:flex' : 'flex'} flex-col h-full`}>
        {renderSidebarContent()}
      </div>

      {/* Chat Window */}
      <div className={`flex-1 ${showMobileChat ? 'flex' : 'hidden lg:flex'} flex-col h-full`}>
        {selectedChat ? (
          <ChatWindow
            chat={selectedChat}
            onBack={onBack}
            onSendMessage={onSendMessage}
            onStartCall={onStartCall}
          />
        ) : (
          <EmptyChat />
        )}
      </div>
    </div>
  );
}
