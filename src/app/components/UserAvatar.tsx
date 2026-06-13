interface UserAvatarProps {
  size?: number;
  onClick?: () => void;
}

export function UserAvatar({ size = 34, onClick }: UserAvatarProps) {
  return (
    <button
      onClick={onClick}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#007AFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="8" r="4" fill="white"/>
        <path d="M3 20c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    </button>
  );
}
