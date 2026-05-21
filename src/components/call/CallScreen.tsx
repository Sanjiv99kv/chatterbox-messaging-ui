import { useState } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, Volume2 } from 'lucide-react';
import { type User } from '@/data/mockData';

interface CallScreenProps {
  user: User;
  type: 'voice' | 'video';
  incoming: boolean;
  onEnd: () => void;
}

export function CallScreen({ user, type, incoming, onEnd }: CallScreenProps) {
  const [muted, setMuted] = useState(false);
  const [videoOn, setVideoOn] = useState(type === 'video');

  return (
    <div className="h-full flex flex-col items-center justify-center bg-background relative">
      {/* Background blur effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background" />

      <div className="relative z-10 flex flex-col items-center">
        <img src={user.avatar} alt={user.name} className="w-28 h-28 rounded-full object-cover mb-6 shadow-lg" />
        <h2 className="text-2xl font-bold text-foreground mb-1">{user.name}</h2>
        <p className="text-muted-foreground text-sm mb-12">
          {incoming ? 'Incoming call...' : 'Calling...'}
        </p>

        {incoming ? (
          <div className="flex items-center gap-8">
            <button onClick={onEnd} className="w-16 h-16 rounded-full bg-destructive flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity">
              <PhoneOff className="w-7 h-7 text-primary-foreground" />
            </button>
            <button onClick={() => {}} className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity">
              <Phone className="w-7 h-7 text-primary-foreground" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-5">
            <button
              onClick={() => setMuted(!muted)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${muted ? 'bg-destructive/20 text-destructive' : 'bg-secondary text-foreground'}`}
            >
              {muted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>
            {type === 'video' && (
              <button
                onClick={() => setVideoOn(!videoOn)}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${!videoOn ? 'bg-destructive/20 text-destructive' : 'bg-secondary text-foreground'}`}
              >
                {videoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
              </button>
            )}
            <button className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-foreground">
              <Volume2 className="w-6 h-6" />
            </button>
            <button onClick={onEnd} className="w-14 h-14 rounded-full bg-destructive flex items-center justify-center hover:opacity-90 transition-opacity">
              <PhoneOff className="w-6 h-6 text-primary-foreground" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
