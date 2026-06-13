import { StatusBar } from "./StatusBar";
import { UserAvatar } from "./UserAvatar";
import type { Transaction } from "../data/types";

interface AssetsScreenProps {
  transactions: Transaction[];
  onProfile: () => void;
}

function StatBox({ label, value, iconBg, arrow }: { label: string; value: string; iconBg: string; arrow: "down" | "up" }) {
  return (
    <div style={{ flex: 1, background: "white", borderRadius: 14, padding: "12px 14px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
      <div className="flex items-center gap-1.5 mb-2">
        <div style={{ width: 26, height: 26, borderRadius: 8, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            {arrow === "down"
              ? <path d="M6.5 2v9M2 7l4.5 4.5L11 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              : <path d="M6.5 11V2M2 6l4.5-4.5L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            }
          </svg>
        </div>
        <span style={{ fontSize: 12, color: "#8E8E93" }}>{label}</span>
      </div>
      <div style={{ fontSize: 17, fontWeight: 600, color: "#1C1C1E" }}>{value}</div>
    </div>
  );
}

export function AssetsScreen({ transactions, onProfile }: AssetsScreenProps) {
  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const netAssets = totalIncome - totalExpense;

  return (
    <div className="flex flex-col h-full" style={{ background: "#F2F2F7" }}>
      <StatusBar time="16:29" />

      <div className="flex items-center justify-end px-4 pb-2">
        <UserAvatar onClick={onProfile} />
      </div>

      <div className="px-5 pb-4">
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1C1C1E", margin: 0 }}>资产</h1>
      </div>

      {/* Net assets card */}
      <div className="mx-4 mb-3">
        <div style={{ background: "white", borderRadius: 16, padding: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-1.5 mb-1">
            <span style={{ fontSize: 13, color: "#8E8E93" }}>净资产</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6.5" stroke="#C7C7CC" strokeWidth="1.2"/>
              <path d="M8 7.5v4" stroke="#C7C7CC" strokeWidth="1.3" strokeLinecap="round"/>
              <circle cx="8" cy="5.5" r="0.75" fill="#C7C7CC"/>
            </svg>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#1C1C1E", letterSpacing: -0.5 }}>
            ¥{netAssets.toFixed(2)}
          </div>
          <div className="flex items-center gap-4 mt-2">
            <span style={{ fontSize: 12, color: "#8E8E93" }}>总资产 ¥{totalIncome.toFixed(2)}</span>
            <span style={{ fontSize: 12, color: "#8E8E93" }}>总负债 ¥0.00</span>
          </div>
        </div>
      </div>

      {/* Stat boxes */}
      <div className="mx-4 flex gap-3 mb-4">
        <StatBox label="总收入" value={`¥${totalIncome.toFixed(2)}`} iconBg="#34C759" arrow="down" />
        <StatBox label="总支出" value={`¥${totalExpense.toFixed(2)}`} iconBg="#34C759" arrow="up" />
      </div>

      {transactions.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <span style={{ fontSize: 14, color: "#C7C7CC" }}>暂无数据</span>
        </div>
      ) : (
        <div className="flex-1" />
      )}
    </div>
  );
}
