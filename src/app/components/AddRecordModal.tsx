import { useState } from "react";
import type { Transaction, TransactionType } from "../data/types";

interface Category {
  id: string;
  label: string;
  iconBg: string;
  iconEmoji: string;
  children: { id: string; label: string; iconBg: string; iconEmoji: string }[];
}

const CATEGORIES: Category[] = [
  {
    id: "clothing", label: "服饰", iconBg: "#3C3C43", iconEmoji: "👔",
    children: [
      { id: "dad", label: "爸爸", iconBg: "#5AC8FA", iconEmoji: "👔" },
      { id: "mom", label: "妈妈", iconBg: "#FF2D55", iconEmoji: "👗" },
      { id: "son", label: "儿子", iconBg: "#FFD60A", iconEmoji: "👕" },
    ],
  },
  {
    id: "food", label: "吃喝", iconBg: "#636366", iconEmoji: "🍜",
    children: [
      { id: "meal", label: "三餐", iconBg: "#FF9500", iconEmoji: "🍱" },
      { id: "fruit", label: "蔬果", iconBg: "#34C759", iconEmoji: "🍎" },
      { id: "snack", label: "零食", iconBg: "#FF6B35", iconEmoji: "🍿" },
      { id: "drink", label: "饮料", iconBg: "#5AC8FA", iconEmoji: "🧃" },
    ],
  },
  {
    id: "housing", label: "住房", iconBg: "#636366", iconEmoji: "🏠",
    children: [
      { id: "rent", label: "房贷", iconBg: "#8E8E93", iconEmoji: "🏦" },
      { id: "utility", label: "水电费", iconBg: "#5AC8FA", iconEmoji: "💧" },
      { id: "property", label: "物业费", iconBg: "#34C759", iconEmoji: "🏢" },
      { id: "parking", label: "停车费", iconBg: "#FF9500", iconEmoji: "🅿️" },
    ],
  },
  {
    id: "transport", label: "出行", iconBg: "#636366", iconEmoji: "🚗",
    children: [
      { id: "fuel", label: "加油", iconBg: "#FF9500", iconEmoji: "⛽" },
      { id: "didi", label: "打车", iconBg: "#FF6B35", iconEmoji: "🚕" },
      { id: "park2", label: "停车", iconBg: "#8E8E93", iconEmoji: "🅿️" },
    ],
  },
];

type RecordTab = "支出" | "收入" | "转账";

interface AddRecordModalProps {
  onClose: () => void;
  onSave: (tx: Omit<Transaction, "id" | "ledgerId">) => void;
  onCategoryManage: () => void;
}

export function AddRecordModal({ onClose, onSave, onCategoryManage }: AddRecordModalProps) {
  const [tab, setTab] = useState<RecordTab>("支出");
  const [cents, setCents] = useState(0); // store as integer cents
  const [selectedCatId, setSelectedCatId] = useState<string>("clothing");
  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>("clothing");
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [note, setNote] = useState("");

  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
  const amountDisplay = (cents / 100).toFixed(2);

  const activeCat = CATEGORIES.find(c => c.id === selectedCatId);
  const activeSub = activeCat?.children.find(s => s.id === selectedSubId);
  const displayIcon = activeSub ?? activeCat;

  function handleKey(key: string) {
    if (key === "←") {
      setCents(c => Math.floor(c / 10));
    } else if (/^\d$/.test(key)) {
      setCents(c => Math.min(c * 10 + Number(key), 9999999));
    }
  }

  function handleSave(andNew = false) {
    if (cents === 0) return;
    const cat = activeCat!;
    const sub = activeSub;
    onSave({
      type: tab === "支出" ? "expense" : tab === "收入" ? "income" : "transfer",
      category: cat.label,
      subcategory: sub?.label ?? cat.label,
      iconEmoji: displayIcon?.iconEmoji ?? "💰",
      iconBg: displayIcon?.iconBg ?? "#E5E5EA",
      amount: cents / 100,
      date: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
      time: timeStr,
      note,
    });
    if (!andNew) onClose();
    else { setCents(0); setNote(""); }
  }

  const NUMPAD = [
    ["1","2","3","+×"],
    ["4","5","6","-÷"],
    ["7","8","9","保存再记"],
    [".","0","←","完成"],
  ];

  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", zIndex: 50 }}>
      {/* Dim overlay */}
      <div style={{ flex: 1, background: "rgba(0,0,0,0.3)" }} onClick={onClose} />

      {/* Sheet */}
      <div style={{ background: "#F2F2F7", borderRadius: "20px 20px 0 0", display: "flex", flexDirection: "column", maxHeight: "88%" }}>

        {/* Fixed header */}
        <div style={{ background: "white", borderRadius: "20px 20px 0 0", flexShrink: 0 }}>
          <div className="flex items-center px-4 pt-3 pb-0 gap-2">
            <button onClick={onClose} style={{ padding: 4 }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M13 1L1 13" stroke="#8E8E93" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </button>
            <div className="flex flex-1 justify-center gap-6">
              {(["支出","收入","转账"] as RecordTab[]).map((t) => (
                <button key={t} onClick={() => setTab(t)} style={{
                  fontSize: 14, fontWeight: tab === t ? 600 : 400,
                  color: tab === t ? "#1C1C1E" : "#8E8E93",
                  paddingBottom: 10,
                  borderBottom: tab === t ? "2px solid #007AFF" : "2px solid transparent",
                }}>{t}</button>
              ))}
            </div>
            <button onClick={onCategoryManage} style={{
              fontSize: 12, color: "#007AFF", padding: "4px 8px",
              background: "#F2F2F7", borderRadius: 8,
            }}>分类管理</button>
          </div>
        </div>

        {/* Scrollable category list */}
        <div style={{ background: "white", overflowY: "auto", flexShrink: 1, maxHeight: 220, scrollbarWidth: "none" }}>
          {CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <button
                className="w-full flex items-center gap-3 px-4 py-2.5"
                style={{ background: "white" }}
                onClick={() => {
                  setSelectedCatId(cat.id);
                  setExpandedId(expandedId === cat.id ? null : cat.id);
                  setSelectedSubId(null);
                }}
              >
                <svg width="8" height="10" viewBox="0 0 8 10" fill="none" style={{
                  flexShrink: 0,
                  transform: expandedId === cat.id ? "rotate(90deg)" : "none",
                  transition: "transform 0.15s",
                }}>
                  <path d="M1 1l6 4-6 4" stroke="#C7C7CC" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div style={{
                  width: 34, height: 34, borderRadius: 17,
                  background: cat.iconBg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, flexShrink: 0,
                  border: selectedCatId === cat.id && !selectedSubId ? "2px solid #007AFF" : "2px solid transparent",
                }}>{cat.iconEmoji}</div>
                <span style={{ flex: 1, fontSize: 14, color: "#1C1C1E", textAlign: "left" }}>{cat.label}</span>
              </button>
              {expandedId === cat.id && (
                <div style={{ background: "#FAFAFA", padding: "6px 16px 10px 52px", display: "flex", flexWrap: "wrap", gap: 14 }}>
                  {cat.children.map((sub) => (
                    <button key={sub.id} className="flex flex-col items-center gap-1"
                      onClick={() => { setSelectedCatId(cat.id); setSelectedSubId(sub.id); }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 22,
                        background: sub.iconBg,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 22,
                        border: selectedSubId === sub.id ? "2.5px solid #007AFF" : "2.5px solid transparent",
                      }}>{sub.iconEmoji}</div>
                      <span style={{ fontSize: 11, color: "#3C3C43" }}>{sub.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Fixed input area */}
        <div style={{ background: "#F2F2F7", borderTop: "0.5px solid rgba(0,0,0,0.1)", padding: "10px 16px 8px", flexShrink: 0 }}>
          <div className="flex items-center gap-3">
            <div style={{
              width: 42, height: 42, borderRadius: 21,
              background: displayIcon?.iconBg ?? "#E5E5EA",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, flexShrink: 0,
            }}>{displayIcon?.iconEmoji ?? "💰"}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 26, fontWeight: 600, color: "#FF9500", letterSpacing: -0.5 }}>
                ¥{amountDisplay}
              </div>
              {showNoteInput ? (
                <input
                  autoFocus
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="填写备注…"
                  style={{ fontSize: 12, color: "#3C3C43", background: "transparent", border: "none", outline: "none", width: "100%", marginTop: 2 }}
                />
              ) : (
                <div className="flex items-center gap-2 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <circle cx="6" cy="6" r="5" stroke="#C7C7CC" strokeWidth="1"/>
                    <path d="M6 3.5v3l2 1.5" stroke="#C7C7CC" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontSize: 12, color: "#8E8E93" }}>{timeStr}</span>
                  <button onClick={() => setShowNoteInput(true)} style={{ fontSize: 12, color: "#C7C7CC" }}>
                    {note || "点击填写备注"}
                  </button>
                </div>
              )}
            </div>
            <button onClick={() => setShowNoteInput(v => !v)} style={{ padding: 4 }}>
              <svg width="14" height="9" viewBox="0 0 14 9" fill="none" style={{ transform: showNoteInput ? "rotate(180deg)" : "none" }}>
                <path d="M1 1l6 6 6-6" stroke="#C7C7CC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Fixed numpad */}
        <div style={{ background: "#F2F2F7", padding: "4px 10px 30px", flexShrink: 0 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridTemplateRows: "repeat(4,46px)", gap: 8 }}>
            {NUMPAD.map((row, ri) =>
              row.map((key, ci) => {
                const isComplete = key === "完成";
                const isSave = key === "保存再记";
                const isOp = ["+×","-÷"].includes(key);
                const isBack = key === "←";
                return (
                  <button
                    key={`${ri}-${ci}`}
                    onClick={() => {
                      if (isComplete) handleSave(false);
                      else if (isSave) handleSave(true);
                      else if (!isOp) handleKey(key);
                    }}
                    style={{
                      borderRadius: 10,
                      background: isComplete ? "#FF9500" : isSave ? "#E5E5EA" : isOp ? "#D1D1D6" : "white",
                      color: isComplete ? "white" : "#1C1C1E",
                      fontSize: isSave ? 11 : 17,
                      fontWeight: isComplete ? 700 : 400,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                    }}
                  >
                    {isBack ? (
                      <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                        <path d="M7 1L2 8l5 7" stroke="#1C1C1E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                        <line x1="2" y1="8" x2="18" y2="8" stroke="#1C1C1E" strokeWidth="1.6" strokeLinecap="round"/>
                      </svg>
                    ) : key}
                  </button>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
