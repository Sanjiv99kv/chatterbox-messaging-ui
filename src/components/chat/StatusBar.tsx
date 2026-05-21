import { Plus } from 'lucide-react';
import { mockStories, type Story } from '@/data/mockData';

export function StatusBar() {
  return (
    <div className="px-4 py-3 border-b border-border">
      <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-1">
        {mockStories.map((story, i) => (
          <StoryAvatar key={story.id} story={story} isFirst={i === 0} />
        ))}
      </div>
    </div>
  );
}

function StoryAvatar({ story, isFirst }: { story: Story; isFirst: boolean }) {
  return (
    <button className="flex flex-col items-center gap-1 flex-shrink-0 group">
      <div className="relative">
        <div
          className={`w-14 h-14 rounded-full p-[2px] ${
            story.viewed ? 'bg-muted' : 'bg-gradient-to-br from-primary to-status-online'
          }`}
        >
          <img
            src={story.user.avatar}
            alt={story.user.name}
            className="w-full h-full rounded-full bg-card object-cover border-2 border-card"
          />
        </div>
        {isFirst && (
          <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center border-2 border-card">
            <Plus className="w-3 h-3 text-primary-foreground" />
          </div>
        )}
      </div>
      <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors truncate max-w-[56px]">
        {isFirst ? 'My Status' : story.user.name}
      </span>
    </button>
  );
}
