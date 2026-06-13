import { useState } from "react";
import { StatusBar } from "./StatusBar";
import type { Transaction } from "../data/types";

interface LedgerScreenProps {
  ledgerName: string;
  transactions: Transaction[];
  onSwitchLedger: () => void;
  onProfile: () => void;
  onAdd: () => void;
}

function formatAmount(amount: number, type: string) {
  const sign = type === "income" ? "+" : "-";
  return `${sign}¥${amount.toFixed(2)}`;
}

function groupByDate(txs: Transaction[]) {
  const map = new Map<string, Transaction[]>();
  txs.forEach((tx) => {
    const list = map.get(tx.date) ?? [];
    list.push(tx);
    map.set(tx.date, list);
  });
  return Array.from(map.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, list]) => ({ date, list }));
}

function formatDateHeader(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const wd = weekdays[d.getDay()];
  return { label: `${String(m).padStart(2, "0")}/${String(day).padStart(2, "0")} ${wd}` };
}

export function LedgerScreen({ ledgerName, transactions, onSwitchLedger, onProfile, onAdd }: LedgerScreenProps) {
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(6);

  const monthTxs = transactions.filter((tx) => {
    const [y, m] = tx.date.split("-").map(Number);
    return y === currentYear && m === currentMonth;
  });

  const totalExpense = monthTxs.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalIncome = monthTxs.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const groups = groupByDate(monthTxs);

  function prevMonth() {
    if (currentMonth === 1) { setCurrentYear(y => y - 1); setCurrentMonth(12); }
    else setCurrentMonth(m => m - 1);
  }
  function nextMonth() {
    if (currentMonth === 12) { setCurrentYear(y => y + 1); setCurrentMonth(1); }
    else setCurrentMonth(m => m + 1);
  }

  return (
    <div className="flex flex-col h-full relative" style={{ background: "#F2F2F7" }}>
      <StatusBar time="16:29" />

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 pb-2">
        <button
          onClick={onSwitchLedger}
          style={{
            width: 34, height: 34, borderRadius: 17, background: "white",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
          }}
        >
          <svg width="17" height="13" viewBox="0 0 17 13" fill="none">
            <path d="M1 3h10M1 6.5h6M1 10h8" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M12 1l4 3-4 3" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 9l-4 3 4 3" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(0,-3)"/>
          </svg>
        </button>

        {/* Member avatars */}
        <div className="flex items-center">
          <div style={{
            width: 32, height: 32, borderRadius: 16, background: "#1C1C1E",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "2px solid white", boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3m7-10v4a2 2 0 0 1-2 2H9l-2 5v1h12a2 2 0 0 0 2-2l-1-8a2 2 0 0 0-2-2H14z"/>
            </svg>
          </div>
          <div
            onClick={onProfile}
            style={{
              width: 32, height: 32, borderRadius: 16, background: "#FFD5C8",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "2px solid white", boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              overflow: "hidden", cursor: "pointer", marginLeft: -8,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <ellipse cx="14" cy="10" rx="6" ry="6.5" fill="#C97C4A"/>
              <ellipse cx="14" cy="23" rx="9" ry="7" fill="#C97C4A"/>
              <ellipse cx="14" cy="10.5" rx="5" ry="5.5" fill="#F4A87B"/>
              <path d="M9 9c1-4 10-4 11 0" fill="#8B4513"/>
              <ellipse cx="11.5" cy="11.5" rx="1" ry="1.2" fill="#3C2A1E"/>
              <ellipse cx="16.5" cy="11.5" rx="1" ry="1.2" fill="#3C2A1E"/>
            </svg>
          </div>
          <button style={{
            width: 28, height: 28, borderRadius: 14, background: "white",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)", marginLeft: -8,
            border: "1.5px dashed #C7C7CC",
          }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 2v8M2 6h8" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="px-5 pb-3">
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1C1C1E", margin: 0 }}>{ledgerName}</h1>
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-1.5">
            <span style={{ fontSize: 14, color: "#3C3C43", fontWeight: 500 }}>
              {currentYear}年{currentMonth}月
            </span>
            <button onClick={prevMonth} style={{ padding: "2px 4px" }}>
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                <path d="M6 1L1 6L6 11" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button onClick={nextMonth} style={{ padding: "2px 4px" }}>
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                <path d="M1 1L6 6L1 11" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <button style={{ fontSize: 13, color: "#8E8E93" }}>收支日历</button>
        </div>
      </div>

      {/* Summary card */}
      <div className="mx-4 mb-3">
        <div style={{ background: "white", borderRadius: 16, padding: "14px 16px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-1.5 mb-1">
            <div style={{ background: "#FF9500", borderRadius: 6, padding: "2px 8px", fontSize: 11, color: "white", fontWeight: 600 }}>
              总支出
            </div>
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#1C1C1E", letterSpacing: -0.5 }}>
            ¥{totalExpense.toFixed(2)}
          </div>
          <div className="flex items-center gap-4 mt-2">
            <span style={{ fontSize: 12, color: "#8E8E93" }}>总收入 ¥{totalIncome.toFixed(2)}</span>
            <span style={{ fontSize: 12, color: "#8E8E93" }}>
              月结余 {balance >= 0 ? "" : "-"}¥{Math.abs(balance).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Transaction list */}
      <div className="flex-1 overflow-y-auto px-4 pb-24" style={{ scrollbarWidth: "none" }}>
        {groups.length === 0 && (
          <div className="flex items-center justify-center py-16">
            <span style={{ fontSize: 14, color: "#C7C7CC" }}>暂无记录</span>
          </div>
        )}
        {groups.map(({ date, list }) => {
          const { label } = formatDateHeader(date);
          const dayExpense = list.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
          return (
            <div key={date} className="mb-2">
              <div className="flex items-center justify-between py-2">
                <span style={{ fontSize: 13, color: "#3C3C43", fontWeight: 600 }}>{label}</span>
                <span style={{ fontSize: 12, color: "#8E8E93" }}>
                  支出: ¥{dayExpense.toFixed(2)}
                  <svg style={{ display: "inline", marginLeft: 3 }} width="8" height="6" viewBox="0 0 8 6" fill="none">
                    <path d="M1 1l3 3 3-3" stroke="#8E8E93" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
              <div style={{ background: "white", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
                {list.map((tx, idx) => (
                  <div key={tx.id}>
                    {idx > 0 && <div style={{ height: 0.5, background: "#F2F2F7", marginLeft: 56 }} />}
                    <div className="flex items-center px-3 py-3 gap-3">
                      <div style={{
                        width: 40, height: 40, borderRadius: 20, background: tx.iconBg,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 18, flexShrink: 0,
                      }}>
                        {tx.iconEmoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div style={{ fontSize: 14, color: "#1C1C1E", fontWeight: 500 }}>
                          {tx.category}-{tx.subcategory}
                        </div>
                        <div style={{ fontSize: 12, color: "#8E8E93", marginTop: 1 }}>
                          {tx.time}{tx.note ? ` · ${tx.note}` : ""}
                        </div>
                      </div>
                      <span style={{ fontSize: 15, color: "#1C1C1E", fontWeight: 500, flexShrink: 0 }}>
                        {formatAmount(tx.amount, tx.type)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* FAB */}
      <button
        onClick={onAdd}
        style={{
          position: "absolute", bottom: 100, right: 20,
          width: 52, height: 52, borderRadius: 26,
          background: "#FF9500",
          boxShadow: "0 4px 16px rgba(255,149,0,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <line x1="11" y1="4" x2="11" y2="18" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
          <line x1="4" y1="11" x2="18" y2="11" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}
