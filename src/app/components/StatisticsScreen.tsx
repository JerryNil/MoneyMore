import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { StatusBar } from "./StatusBar";
import { UserAvatar } from "./UserAvatar";
import type { Transaction } from "../data/types";

type Period = "周" | "月" | "年" | "全部" | "范围";

const PERIODS: Period[] = ["周", "月", "年", "全部", "范围"];

const PIE_COLORS = ["#007AFF", "#FF9500", "#34C759", "#AF52DE", "#FF2D55", "#FFD60A", "#5AC8FA", "#FF6B35"];

const MEMBERS = ["家庭", "爸爸", "妈妈", "儿子"];
const MEMBER_BUDGETS: Record<string, number> = { 家庭: 2000, 爸爸: 1500, 妈妈: 1200, 儿子: 800 };

interface StatisticsScreenProps {
  transactions: Transaction[];
  onProfile: () => void;
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}
function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month - 1, 1).getDay(); // 0=Sun
}

export function StatisticsScreen({ transactions, onProfile }: StatisticsScreenProps) {
  const [period, setPeriod] = useState<Period>("月");
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(6);
  const [pieTab, setPieTab] = useState<"支出" | "收入">("支出");

  // Filter transactions by selected month
  const monthTxs = transactions.filter((tx) => {
    const [y, m] = tx.date.split("-").map(Number);
    return y === calYear && m === calMonth;
  });

  const totalExpense = monthTxs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalIncome = monthTxs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const dailyAvg = daysInMonth > 0 ? totalExpense / daysInMonth : 0;

  // Daily map for calendar
  const dailyMap: Record<number, number> = {};
  monthTxs.filter(t => t.type === "expense").forEach((tx) => {
    const day = Number(tx.date.split("-")[2]);
    dailyMap[day] = (dailyMap[day] ?? 0) + tx.amount;
  });

  // Category breakdown for pie
  const catMap: Record<string, number> = {};
  monthTxs.filter(t => t.type === (pieTab === "支出" ? "expense" : "income")).forEach((tx) => {
    catMap[tx.category] = (catMap[tx.category] ?? 0) + tx.amount;
  });
  const pieData = Object.entries(catMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
  const pieTotal = pieData.reduce((s, d) => s + d.value, 0);

  // Member breakdown (mock assignment based on subcategory)
  const memberMap: Record<string, number> = { 家庭: 0, 爸爸: 0, 妈妈: 0, 儿子: 0 };
  monthTxs.filter(t => t.type === "expense").forEach((tx) => {
    if (tx.subcategory === "美容按摩") memberMap["妈妈"] += tx.amount;
    else if (tx.subcategory === "培训" || tx.subcategory === "玩具") memberMap["儿子"] += tx.amount;
    else if (tx.subcategory === "三餐" || tx.subcategory === "加油") memberMap["爸爸"] += tx.amount;
    else memberMap["家庭"] += tx.amount;
  });

  function prevMonth() {
    if (calMonth === 1) { setCalYear(y => y - 1); setCalMonth(12); }
    else setCalMonth(m => m - 1);
  }
  function nextMonth() {
    if (calMonth === 12) { setCalYear(y => y + 1); setCalMonth(1); }
    else setCalMonth(m => m + 1);
  }

  const today = new Date();
  const isCurrentMonth = calYear === today.getFullYear() && calMonth === (today.getMonth() + 1);
  const todayDay = today.getDate();

  const firstDow = getFirstDayOfWeek(calYear, calMonth);

  return (
    <div className="flex flex-col h-full" style={{ background: "#F2F2F7" }}>
      <StatusBar time="17:12" />

      {/* Top bar */}
      <div className="flex items-center justify-end px-4 pb-2">
        <UserAvatar onClick={onProfile} />
      </div>

      {/* Title */}
      <div className="px-5 pb-3">
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1C1C1E", margin: 0 }}>统计</h1>
      </div>

      {/* Period selector */}
      <div className="px-4 mb-2">
        <div style={{ background: "white", borderRadius: 12, padding: 3, display: "flex", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          {PERIODS.map((p) => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              flex: 1, padding: "6px 0", borderRadius: 9,
              fontSize: 13, fontWeight: period === p ? 600 : 400,
              color: period === p ? "#1C1C1E" : "#8E8E93",
              background: period === p ? "#F2F2F7" : "transparent",
              transition: "all 0.15s",
            }}>{p}</button>
          ))}
        </div>
      </div>

      {/* Month navigation */}
      <div className="px-4 mb-3 flex items-center justify-between">
        <button onClick={prevMonth} style={{
          width: 28, height: 28, borderRadius: 14, background: "#007AFF",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="8" height="13" viewBox="0 0 8 13" fill="none">
            <path d="M7 1L1.5 6.5L7 12" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#1C1C1E" }}>
          {calYear}年{calMonth}月
        </span>
        <button onClick={nextMonth} style={{
          width: 28, height: 28, borderRadius: 14, background: "#007AFF",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="8" height="13" viewBox="0 0 8 13" fill="none">
            <path d="M1 1l5.5 5.5L1 12" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Scrollable cards */}
      <div className="flex-1 overflow-y-auto px-4 pb-24" style={{ scrollbarWidth: "none" }}>

        {/* 收支统计 */}
        <div style={{ background: "white", borderRadius: 16, padding: "14px 16px", marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div style={{ width: 20, height: 20, borderRadius: 6, background: "#FFD60A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>📊</div>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1E" }}>收支统计</span>
            </div>
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path d="M1 1l5 5-5 5" stroke="#C7C7CC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-y-4">
            {[
              { label: "支出", value: totalExpense },
              { label: "收入", value: totalIncome },
              { label: "结余", value: Math.abs(balance) },
              { label: "日均支出", value: dailyAvg },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center gap-0.5">
                  <span style={{ fontSize: 12, color: "#8E8E93" }}>{item.label}</span>
                  <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                    <path d="M1 1l4 4-4 4" stroke="#C7C7CC" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#1C1C1E", marginTop: 2 }}>
                  ¥{item.value.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 支出分类详情 */}
        <div style={{ background: "white", borderRadius: 16, padding: "14px 16px", marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div style={{ width: 20, height: 20, borderRadius: 6, background: "#FFD60A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>🗂️</div>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1E" }}>支出分类详情</span>
            </div>
            <div className="flex items-center gap-1">
              {(["支出", "收入"] as const).map((t) => (
                <button key={t} onClick={() => setPieTab(t)} style={{
                  fontSize: 12, padding: "3px 10px", borderRadius: 12,
                  background: pieTab === t ? "#007AFF" : "transparent",
                  color: pieTab === t ? "white" : "#8E8E93",
                  fontWeight: pieTab === t ? 600 : 400, transition: "all 0.15s",
                }}>{t}</button>
              ))}
            </div>
          </div>
          {/* Donut */}
          <div style={{ position: "relative", height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData.length > 0 ? pieData : [{ name: "暂无", value: 1 }]}
                  cx="50%" cy="50%" innerRadius={55} outerRadius={80}
                  dataKey="value" strokeWidth={0}>
                  {(pieData.length > 0 ? pieData : [{ name: "暂无", value: 1 }]).map((_, i) => (
                    <Cell key={i} fill={pieData.length > 0 ? PIE_COLORS[i % PIE_COLORS.length] : "#E5E5EA"} />
                  ))}
                </Pie>
                {pieData.length > 0 && <Tooltip formatter={(v: number) => `¥${v.toFixed(2)}`} />}
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center", pointerEvents: "none" }}>
              <div style={{ fontSize: 11, color: "#8E8E93" }}>总{pieTab}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#1C1C1E" }}>¥{pieTotal.toFixed(2)}</div>
            </div>
          </div>
          {/* Legend */}
          {pieData.length > 0 && (
            <div className="flex flex-col gap-1.5 mt-2">
              {pieData.slice(0, 5).map((d, i) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: PIE_COLORS[i % PIE_COLORS.length], flexShrink: 0 }} />
                  <span style={{ flex: 1, fontSize: 12, color: "#3C3C43" }}>{d.name}</span>
                  <span style={{ fontSize: 12, color: "#1C1C1E", fontWeight: 500 }}>¥{d.value.toFixed(2)}</span>
                  <span style={{ fontSize: 11, color: "#8E8E93", width: 36, textAlign: "right" }}>
                    {pieTotal > 0 ? Math.round(d.value / pieTotal * 100) : 0}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 账单日历 */}
        <div style={{ background: "white", borderRadius: 16, padding: "14px 16px", marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-2 mb-3">
            <div style={{ width: 20, height: 20, borderRadius: 6, background: "#FFD60A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>📋</div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1E" }}>账单日历</span>
          </div>
          {/* Week headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2, marginBottom: 4 }}>
            {["日","一","二","三","四","五","六"].map(d => (
              <div key={d} style={{ textAlign: "center", fontSize: 11, color: "#8E8E93", padding: "2px 0" }}>{d}</div>
            ))}
          </div>
          {/* Days grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
            {Array.from({ length: firstDow }).map((_, i) => <div key={`e${i}`} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const amt = dailyMap[day];
              const isToday = isCurrentMonth && day === todayDay;
              return (
                <div key={day} style={{
                  display: "flex", flexDirection: "column", alignItems: "center",
                  padding: "4px 2px", borderRadius: 8,
                  background: isToday ? "#FFD60A" : "transparent",
                }}>
                  <span style={{ fontSize: isToday ? 11 : 12, fontWeight: isToday ? 600 : 400, color: "#1C1C1E" }}>
                    {isToday ? "今天" : day}
                  </span>
                  {amt != null ? (
                    <span style={{ fontSize: 9, color: "#8E8E93", marginTop: 1, lineHeight: 1.2 }}>
                      {amt >= 1000 ? `${(amt/1000).toFixed(1)}k` : amt.toFixed(amt < 10 ? 2 : 0)}
                    </span>
                  ) : (
                    <span style={{ fontSize: 9, color: "#E5E5EA" }}>-</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 排行榜 */}
        <div style={{ background: "white", borderRadius: 16, padding: "14px 16px", marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-2 mb-3">
            <div style={{ width: 20, height: 20, borderRadius: 6, background: "#FFD60A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>🏆</div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1E" }}>支出排行</span>
          </div>
          {pieData.length === 0 && <div style={{ fontSize: 13, color: "#C7C7CC", textAlign: "center", padding: "12px 0" }}>暂无数据</div>}
          {pieData.slice(0, 6).map((d, i) => {
            const pct = pieTotal > 0 ? d.value / pieTotal : 0;
            return (
              <div key={d.name} className="flex items-center gap-2 mb-2">
                <span style={{ fontSize: 12, color: "#8E8E93", width: 16, textAlign: "center" }}>{i + 1}</span>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: PIE_COLORS[i % PIE_COLORS.length], flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: 13, color: "#3C3C43" }}>{d.name}</span>
                <div style={{ width: 80, height: 6, borderRadius: 3, background: "#F2F2F7", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct * 100}%`, background: PIE_COLORS[i % PIE_COLORS.length], borderRadius: 3 }} />
                </div>
                <span style={{ fontSize: 12, color: "#1C1C1E", fontWeight: 500, width: 60, textAlign: "right" }}>
                  ¥{d.value.toFixed(0)}
                </span>
              </div>
            );
          })}
        </div>

        {/* 成员统计 */}
        <div style={{ background: "white", borderRadius: 16, padding: "14px 16px", marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-2 mb-3">
            <div style={{ width: 20, height: 20, borderRadius: 6, background: "#FFD60A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>👥</div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1E" }}>成员支出</span>
          </div>
          {MEMBERS.map((member) => {
            const spent = memberMap[member] ?? 0;
            const budget = MEMBER_BUDGETS[member];
            const pct = Math.min(spent / budget, 1);
            return (
              <div key={member} className="flex items-center gap-3 mb-3">
                <div style={{
                  width: 34, height: 34, borderRadius: 17, background: "#1C1C1E",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, fontSize: 16,
                }}>
                  {member === "家庭" ? "🏠" : member === "爸爸" ? "👨" : member === "妈妈" ? "👩" : "👦"}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontSize: 13, color: "#1C1C1E", fontWeight: 500 }}>{member}</span>
                    <span style={{ fontSize: 12, color: "#8E8E93" }}>¥{spent.toFixed(0)} / ¥{budget}</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: "#F2F2F7", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct * 100}%`, background: pct > 0.8 ? "#FF3B30" : "#34C759", borderRadius: 3, transition: "width 0.3s" }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
