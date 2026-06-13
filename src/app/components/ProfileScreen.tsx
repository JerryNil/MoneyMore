import { StatusBar } from "./StatusBar";

interface MenuItem {
  id: string;
  label: string;
  iconBg: string;
  iconEmoji: string;
}

const MENU_GROUPS: MenuItem[][] = [
  [{ id: "edit", label: "编辑资料", iconBg: "#FF9500", iconEmoji: "🎁" }],
  [{ id: "security", label: "账号安全", iconBg: "#007AFF", iconEmoji: "🔒" }],
  [{ id: "icloud", label: "iCloud 云同步", iconBg: "#2C2C2E", iconEmoji: "☁️" }],
  [
    { id: "import", label: "账单导入", iconBg: "#5856D6", iconEmoji: "⬇️" },
    { id: "export", label: "账单导出", iconBg: "#FFD60A", iconEmoji: "📤" },
  ],
  [{ id: "screenshot", label: "截图导入", iconBg: "#FF6B35", iconEmoji: "🖼️" }],
];

interface ProfileScreenProps {
  onBack: () => void;
}

export function ProfileScreen({ onBack }: ProfileScreenProps) {
  return (
    <div className="flex flex-col h-full" style={{ background: "#F2F2F7" }}>
      <StatusBar time="16:51" />

      {/* Back button */}
      <div className="px-4 pb-2">
        <button
          onClick={onBack}
          style={{
            width: 34,
            height: 34,
            borderRadius: 17,
            background: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          }}
        >
          <svg width="9" height="15" viewBox="0 0 9 15" fill="none">
            <path d="M8 1L1.5 7.5L8 14" stroke="#1C1C1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-10" style={{ scrollbarWidth: "none" }}>
        {/* Avatar + name */}
        <div className="flex flex-col items-center py-6 gap-2">
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 38,
                background: "#FFD5C8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 40,
                overflow: "hidden",
              }}
            >
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <ellipse cx="28" cy="20" rx="12" ry="13" fill="#C97C4A"/>
                <ellipse cx="28" cy="46" rx="18" ry="14" fill="#C97C4A"/>
                <ellipse cx="28" cy="21" rx="10" ry="11" fill="#F4A87B"/>
                <path d="M18 18c2-8 20-8 22 0" fill="#8B4513"/>
                <ellipse cx="23" cy="23" rx="2" ry="2.5" fill="#3C2A1E"/>
                <ellipse cx="33" cy="23" rx="2" ry="2.5" fill="#3C2A1E"/>
                <path d="M23 29q5 4 10 0" stroke="#C97C4A" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <path d="M16 15c-3 4-2 9 0 11" stroke="#8B4513" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                <path d="M40 15c3 4 2 9 0 11" stroke="#8B4513" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
            {/* Badge */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 22,
                height: 22,
                borderRadius: 11,
                background: "#8E8E93",
                border: "2px solid #F2F2F7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <circle cx="5.5" cy="5.5" r="4.5" fill="#8E8E93" stroke="white" strokeWidth="0.8"/>
                <path d="M5.5 3.5v2.5" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
                <circle cx="5.5" cy="7.5" r="0.6" fill="white"/>
              </svg>
            </div>
          </div>
          <div
            style={{
              fontSize: 10,
              color: "#8E8E93",
              background: "rgba(0,0,0,0.06)",
              borderRadius: 8,
              padding: "2px 8px",
              marginTop: -6,
            }}
          >
            普通用户
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1C1C1E", margin: "4px 0 0" }}>您的名字</h2>
        </div>

        {/* Menu groups */}
        <div className="flex flex-col gap-3">
          {MENU_GROUPS.map((group, gi) => (
            <div
              key={gi}
              style={{
                background: "white",
                borderRadius: 14,
                overflow: "hidden",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              {group.map((item, idx) => (
                <div key={item.id}>
                  {idx > 0 && (
                    <div style={{ height: 0.5, background: "#F2F2F7", marginLeft: 50 }} />
                  )}
                  <button
                    className="w-full flex items-center gap-3 px-4 py-3.5"
                    style={{ textAlign: "left" as const }}
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 8,
                        background: item.iconBg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 15,
                        flexShrink: 0,
                      }}
                    >
                      {item.iconEmoji}
                    </div>
                    <span
                      style={{
                        flex: 1,
                        fontSize: 15,
                        color: "#1C1C1E",
                        fontWeight: 400,
                      }}
                    >
                      {item.label}
                    </span>
                    <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                      <path d="M1 1l5 5-5 5" stroke="#C7C7CC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
