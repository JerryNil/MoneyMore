interface StatusBarProps {
  time?: string;
}

export function StatusBar({ time = "16:29" }: StatusBarProps) {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1" style={{ height: 44 }}>
      <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.3 }}>{time}</span>
      <div className="flex items-center gap-1.5">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="3" width="3" height="9" rx="1" fill="currentColor" opacity="0.3"/>
          <rect x="4.5" y="2" width="3" height="10" rx="1" fill="currentColor" opacity="0.5"/>
          <rect x="9" y="0" width="3" height="12" rx="1" fill="currentColor" opacity="0.8"/>
          <rect x="13.5" y="0" width="3" height="12" rx="1" fill="currentColor"/>
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 2.5C10.2 2.5 12.2 3.4 13.6 4.9L15 3.4C13.2 1.3 10.7 0 8 0C5.3 0 2.8 1.3 1 3.4L2.4 4.9C3.8 3.4 5.8 2.5 8 2.5Z" fill="currentColor"/>
          <path d="M8 5.5C9.4 5.5 10.7 6.1 11.6 7.1L13 5.6C11.7 4.1 9.9 3.2 8 3.2C6.1 3.2 4.3 4.1 3 5.6L4.4 7.1C5.3 6.1 6.6 5.5 8 5.5Z" fill="currentColor"/>
          <circle cx="8" cy="10" r="1.5" fill="currentColor"/>
        </svg>
        <div className="relative flex items-center">
          <div style={{ width: 25, height: 12, border: '1.2px solid currentColor', borderRadius: 3, padding: '1.5px', opacity: 0.35 }}>
            <div style={{ width: '80%', height: '100%', background: 'currentColor', borderRadius: 1.5 }} />
          </div>
          <div style={{ width: 1.5, height: 5, background: 'currentColor', borderRadius: 1, marginLeft: 1, opacity: 0.4 }} />
        </div>
      </div>
    </div>
  );
}
