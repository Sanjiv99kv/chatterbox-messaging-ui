export function ChatListSkeleton() {
  return (
    <div className="space-y-0">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 px-4 py-3 animate-pulse">
          <div className="w-12 h-12 rounded-full bg-muted flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="flex justify-between">
              <div className="h-3.5 bg-muted rounded w-28" />
              <div className="h-3 bg-muted rounded w-12" />
            </div>
            <div className="h-3 bg-muted rounded w-40" />
          </div>
        </div>
      ))}
    </div>
  );
}
