import { MessageCircle } from 'lucide-react';

export function EmptyChat() {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-chat-bg">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <MessageCircle className="w-12 h-12 text-primary" />
      </div>
      <h2 className="text-xl font-semibold text-foreground mb-2">ChatApp Web</h2>
      <p className="text-muted-foreground text-sm text-center max-w-xs">
        Select a conversation to start messaging or search for someone to chat with.
      </p>
    </div>
  );
}
