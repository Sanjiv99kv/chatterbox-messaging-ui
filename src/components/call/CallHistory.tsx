import { useState } from 'react';
import { Phone, Video, PhoneIncoming, PhoneOutgoing, PhoneMissed, Search, Plus } from 'lucide-react';
import { mockCallHistory, type CallRecord } from '@/data/mockData';

type CallFilter = 'all' | 'missed';

export function CallHistory() {
  const [filter, setFilter] = useState<CallFilter>('all');
  const [search, setSearch] = useState('');

  const filtered = mockCallHistory.filter(call => {
    const matchesFilter = filter === 'all' || call.direction === 'missed';
    const matchesSearch = call.user.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="h-full flex flex-col bg-card border-r border-border">
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-border">
        <h2 className="font-bold text-lg text-foreground">Calls</h2>
        <button className="p-2 rounded-full hover:bg-sidebar-hover transition-colors" title="New call">
          <Plus className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search call log"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-3 py-1.5 flex gap-2">
        {(['all', 'missed'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors capitalize ${
              filter === f
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-muted-foreground hover:bg-sidebar-hover'
            }`}
          >
            {f === 'all' ? 'All' : 'Missed'}
          </button>
        ))}
      </div>

      {/* Call List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-3">
              <Phone className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm text-center">No calls found</p>
          </div>
        ) : (
          filtered.map(call => (
            <CallHistoryItem key={call.id} call={call} />
          ))
        )}
      </div>
    </div>
  );
}

function CallHistoryItem({ call }: { call: CallRecord }) {
  const DirectionIcon = call.direction === 'incoming' ? PhoneIncoming
    : call.direction === 'outgoing' ? PhoneOutgoing
    : PhoneMissed;

  const isMissed = call.direction === 'missed';

  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-sidebar-hover transition-colors cursor-pointer">
      {/* Avatar */}
      <img src={call.user.avatar} alt={call.user.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className={`font-medium text-sm truncate ${isMissed ? 'text-destructive' : 'text-foreground'}`}>
          {call.user.name}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <DirectionIcon className={`w-3.5 h-3.5 flex-shrink-0 ${
            isMissed ? 'text-destructive' : call.direction === 'incoming' ? 'text-primary' : 'text-muted-foreground'
          }`} />
          <span className="text-xs text-muted-foreground truncate">
            {call.timestamp}
            {call.duration && ` · ${call.duration}`}
          </span>
        </div>
      </div>

      {/* Call type icon */}
      <button className="p-2 rounded-full hover:bg-secondary transition-colors flex-shrink-0">
        {call.type === 'voice' ? (
          <Phone className="w-4.5 h-4.5 text-primary" />
        ) : (
          <Video className="w-4.5 h-4.5 text-primary" />
        )}
      </button>
    </div>
  );
}
