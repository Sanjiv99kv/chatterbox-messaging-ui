import { useState, useCallback } from 'react';
import { mockChats, type Chat, type Message } from '@/data/mockData';

export type AppScreen = 'login' | 'otp' | 'chat' | 'settings' | 'call';

export function useAppState() {
  const [screen, setScreen] = useState<AppScreen>('login');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [chats, setChats] = useState<Chat[]>(mockChats);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [callState, setCallState] = useState<{ type: 'voice' | 'video'; incoming: boolean; user: Chat['user'] } | null>(null);

  const selectedChat = chats.find(c => c.id === selectedChatId) || null;

  const selectChat = useCallback((chatId: string) => {
    setSelectedChatId(chatId);
    setShowMobileChat(true);
    // Clear unread
    setChats(prev => prev.map(c => c.id === chatId ? { ...c, unreadCount: 0 } : c));
  }, []);

  const goBackToList = useCallback(() => {
    setShowMobileChat(false);
  }, []);

  const sendMessage = useCallback((chatId: string, text: string) => {
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sent: true,
      type: 'text',
    };
    setChats(prev => prev.map(c =>
      c.id === chatId
        ? { ...c, messages: [...c.messages, newMsg], lastMessage: text, lastMessageTime: newMsg.timestamp }
        : c
    ));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  }, []);

  const startCall = useCallback((type: 'voice' | 'video') => {
    if (selectedChat) {
      setCallState({ type, incoming: false, user: selectedChat.user });
      setScreen('call');
    }
  }, [selectedChat]);

  const endCall = useCallback(() => {
    setCallState(null);
    setScreen('chat');
  }, []);

  return {
    screen, setScreen,
    phoneNumber, setPhoneNumber,
    selectedChat, selectedChatId, selectChat,
    chats, showMobileChat, goBackToList,
    sendMessage, darkMode, toggleDarkMode,
    callState, startCall, endCall,
  };
}
