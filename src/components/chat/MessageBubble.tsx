import { Check, CheckCheck } from 'lucide-react';
import { type Message } from '@/data/mockData';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isSent = message.sent;

  return (
    <div className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-1.5`}>
      <div
        className={`max-w-[75%] px-3 py-2 rounded-2xl relative ${
          isSent
            ? 'bg-bubble-sent text-bubble-sent-foreground rounded-br-md'
            : 'bg-bubble-received text-bubble-received-foreground rounded-bl-md shadow-sm'
        }`}
      >
        {message.type === 'image' && message.mediaUrl && (
          <img src={message.mediaUrl} alt="" className="rounded-lg mb-1 max-w-full" />
        )}
        <p className="text-sm leading-relaxed break-words">{message.text}</p>
        <div className={`flex items-center gap-1 mt-0.5 ${isSent ? 'justify-end' : 'justify-start'}`}>
          <span className="text-[10px] text-muted-foreground">{message.timestamp}</span>
          {isSent && <CheckCheck className="w-3.5 h-3.5 text-primary" />}
        </div>
      </div>
    </div>
  );
}
