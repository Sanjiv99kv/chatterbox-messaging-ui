export function MessagesSkeleton() {
  return (
    <div className="space-y-3 py-4">
      {[false, true, false, true, false].map((sent, i) => (
        <div key={i} className={`flex ${sent ? 'justify-end' : 'justify-start'} animate-pulse`}>
          <div className={`rounded-2xl h-10 ${sent ? 'bg-bubble-sent/50 w-48' : 'bg-bubble-received/50 w-56'}`} />
        </div>
      ))}
    </div>
  );
}
