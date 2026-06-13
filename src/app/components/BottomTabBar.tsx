import React from "react";

type Tab = "ledger" | "assets" | "statistics";

interface BottomTabBarProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

function LedgerIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" rx="2" fill={active ? "#007AFF" : "none"} stroke={active ? "#007AFF" : "#8E8E93"} strokeWidth="1.5"/>
      <line x1="8" y1="8" x2="16" y2="8" stroke={active ? "white" : "#8E8E93"} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="8" y1="12" x2="16" y2="12" stroke={active ? "white" : "#8E8E93"} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="8" y1="16" x2="12" y2="16" stroke={active ? "white" : "#8E8E93"} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function AssetsIcon({ active }: { active: boolean }) {
  const c = active ? "#007AFF" : "#8E8E93";
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="6" width="18" height="12" rx="2" stroke={c} strokeWidth="1.5" fill={active ? "#007AFF" : "none"}/>
      <rect x="3" y="9" width="18" height="3" fill={active ? "rgba(255,255,255,0.3)" : c} opacity={active ? 1 : 0.4}/>
      <rect x="6" y="14" width="4" height="1.5" rx="0.75" fill={active ? "white" : c}/>
      <rect x="14" y="14" width="4" height="1.5" rx="0.75" fill={active ? "white" : c}/>
    </svg>
  );
}

function StatisticsIcon({ active }: { active: boolean }) {
  const c = active ? "#007AFF" : "#8E8E93";
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="14" width="4" height="7" rx="1" fill={c} opacity={active ? 1 : 0.5}/>
      <rect x="10" y="9" width="4" height="12" rx="1" fill={c} opacity={active ? 1 : 0.7}/>
      <rect x="16" y="4" width="4" height="17" rx="1" fill={c}/>
    </svg>
  );
}

const TABS: { key: Tab; label: string; Icon: React.FC<{ active: boolean }> }[] = [
  { key: "ledger", label: "账本", Icon: LedgerIcon },
  { key: "assets", label: "资产", Icon: AssetsIcon },
  { key: "statistics", label: "统计", Icon: StatisticsIcon },
];

export function BottomTabBar({ active, onChange }: BottomTabBarProps) {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 flex items-center"
      style={{
        height: 83,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(20px)",
        borderTop: "0.5px solid rgba(0,0,0,0.12)",
        paddingBottom: 20,
      }}
    >
      {TABS.map(({ key, label, Icon }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className="flex-1 flex flex-col items-center gap-0.5 pt-2"
        >
          <Icon active={active === key} />
          <span
            style={{
              fontSize: 10,
              color: active === key ? "#007AFF" : "#8E8E93",
              fontWeight: active === key ? 600 : 400,
              letterSpacing: 0.1,
            }}
          >
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
