import { StatusBar } from "./StatusBar";
import type { Ledger } from "../data/types";

interface LedgerSwitchScreenProps {
  ledgers: Ledger[];
  activeLedgerId: string;
  onBack: () => void;
  onSelect: (id: string) => void;
  onAdd: () => void;
}

const LEDGER_COLORS = ["#FFD60A", "#FF9500", "#34C759", "#007AFF", "#AF52DE", "#FF2D55"];

export function LedgerSwitchScreen({
  ledgers,
  activeLedgerId,
  onBack,
  onSelect,
  onAdd,
}: LedgerSwitchScreenProps) {
  return (
    <div className="flex flex-col h-full" style={{ background: "#F2F2F7" }}>
      <StatusBar time="16:51" />

      {/* Header */}
      <div className="px-4 pb-3">
        <button
          onClick={onBack}
          style={{
            width: 34, height: 34, borderRadius: 17,
            background: "white",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 1px 4px rgba(0,0,0,0.10)",
          }}
        >
          <svg width="9" height="15" viewBox="0 0 9 15" fill="none">
            <path d="M8 1L1.5 7.5L8 14" stroke="#1C1C1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Grid */}
      <div
        className="px-4"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
      >
        {ledgers.map((ledger, idx) => {
          const isActive = ledger.id === activeLedgerId;
          const color = LEDGER_COLORS[idx % LEDGER_COLORS.length];
          return (
            <div
              key={ledger.id}
              onClick={() => onSelect(ledger.id)}
              style={{
                background: "white",
                borderRadius: 16,
                padding: "14px 12px 12px",
                position: "relative",
                cursor: "pointer",
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              }}
            >
              {/* More menu */}
              <div
                role="button"
                style={{
                  position: "absolute", top: 10, right: 10,
                  width: 28, height: 28, borderRadius: 14,
                  border: "1.5px solid #007AFF",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <svg width="14" height="4" viewBox="0 0 14 4" fill="none">
                  <circle cx="2" cy="2" r="1.5" fill="#007AFF"/>
                  <circle cx="7" cy="2" r="1.5" fill="#007AFF"/>
                  <circle cx="12" cy="2" r="1.5" fill="#007AFF"/>
                </svg>
              </div>

              {/* Color circle */}
              <div style={{ width: 44, height: 44, borderRadius: 22, background: color, marginBottom: 8 }} />

              {/* Name */}
              <div style={{ fontSize: 14, fontWeight: 500, color: "#1C1C1E", marginBottom: 6 }}>
                {ledger.name}
              </div>

              {/* Active checkmark */}
              {isActive && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8l4 4 6-7" stroke="#007AFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          );
        })}

        {/* Add new ledger */}
        <button
          onClick={onAdd}
          style={{
            background: "white",
            borderRadius: 16,
            padding: "14px 12px",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            minHeight: 100,
          }}
        >
          <div
            style={{
              width: 44, height: 44, borderRadius: 22,
              background: "#E5E5EA",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 3v12M3 9h12" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}
