import { PhoneLoginScreen } from '@/components/auth/PhoneLoginScreen';
import { OtpScreen } from '@/components/auth/OtpScreen';
import { ChatLayout } from '@/components/chat/ChatLayout';
import { useAppState } from '@/hooks/useAppState';

const Index = () => {
  const {
    screen, setScreen,
    phoneNumber, setPhoneNumber,
    selectedChat, selectedChatId, selectChat,
    chats, showMobileChat, goBackToList,
    sendMessage, darkMode, toggleDarkMode,
    callState, startCall, endCall,
  } = useAppState();

  if (screen === 'login') {
    return (
      <PhoneLoginScreen
        onSendOtp={(phone) => {
          setPhoneNumber(phone);
          setScreen('otp');
        }}
      />
    );
  }

  if (screen === 'otp') {
    return (
      <OtpScreen
        phoneNumber={phoneNumber}
        onVerify={() => setScreen('chat')}
        onBack={() => setScreen('login')}
      />
    );
  }

  return (
    <ChatLayout
      chats={chats}
      selectedChat={selectedChat}
      selectedChatId={selectedChatId}
      showMobileChat={showMobileChat}
      onSelectChat={selectChat}
      onBack={goBackToList}
      onSendMessage={sendMessage}
      darkMode={darkMode}
      onToggleDark={toggleDarkMode}
      onLogout={() => setScreen('login')}
      callState={callState}
      onStartCall={startCall}
      onEndCall={endCall}
    />
  );
};

export default Index;
