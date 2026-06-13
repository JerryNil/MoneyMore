import { useState } from "react";
import { StatusBar } from "./StatusBar";

interface SubCategory {
  id: string;
  label: string;
  iconBg: string;
  iconEmoji: string;
}
interface Category {
  id: string;
  label: string;
  iconBg: string;
  iconEmoji: string;
  children: SubCategory[];
}

const INITIAL_CATEGORIES: Category[] = [
  {
    id: "daily", label: "日用", iconBg: "#FF3B30", iconEmoji: "🛒",
    children: [
      { id: "taobao", label: "天猫", iconBg: "#FF3B30", iconEmoji: "🐱" },
      { id: "jd", label: "京东", iconBg: "#FF2D55", iconEmoji: "🐶" },
      { id: "pdd", label: "拼多多", iconBg: "#FF9500", iconEmoji: "🛍️" },
      { id: "hema", label: "盒马", iconBg: "#34C759", iconEmoji: "🦐" },
      { id: "douyin", label: "抖音", iconBg: "#1C1C1E", iconEmoji: "🎵" },
      { id: "xhs", label: "小红书", iconBg: "#FF2D55", iconEmoji: "📕" },
      { id: "elder", label: "老老大人", iconBg: "#8E8E93", iconEmoji: "👴" },
      { id: "meituan", label: "美团", iconBg: "#FFD60A", iconEmoji: "🛵" },
    ],
  },
  {
    id: "family", label: "家庭", iconBg: "#FF9500", iconEmoji: "👨‍👩‍👧",
    children: [
      { id: "appliance", label: "家电", iconBg: "#5AC8FA", iconEmoji: "📺" },
      { id: "furniture", label: "家具", iconBg: "#FF9500", iconEmoji: "🪑" },
      { id: "membership", label: "会员订阅", iconBg: "#5856D6", iconEmoji: "⭐" },
    ],
  },
  {
    id: "entertainment", label: "娱乐", iconBg: "#AF52DE", iconEmoji: "🎮",
    children: [
      { id: "trip", label: "旅行", iconBg: "#007AFF", iconEmoji: "✈️" },
      { id: "beauty", label: "美容按摩", iconBg: "#FF2D55", iconEmoji: "💆" },
      { id: "cinema", label: "电影院", iconBg: "#FF9500", iconEmoji: "🎬" },
      { id: "game", label: "游戏", iconBg: "#34C759", iconEmoji: "🎮" },
    ],
  },
  {
    id: "children", label: "儿童", iconBg: "#FFD60A", iconEmoji: "👶",
    children: [
      { id: "train", label: "培训", iconBg: "#FFD60A", iconEmoji: "📚" },
      { id: "toys", label: "玩具", iconBg: "#FF9500", iconEmoji: "🧸" },
      { id: "gift", label: "礼玩", iconBg: "#FF6B35", iconEmoji: "🎁" },
      { id: "tuition", label: "学费", iconBg: "#34C759", iconEmoji: "💰" },
    ],
  },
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
  {
    id: "insurance", label: "保险", iconBg: "#636366", iconEmoji: "🛡️",
    children: [
      { id: "life", label: "意外保", iconBg: "#5856D6", iconEmoji: "❤️" },
      { id: "med", label: "商保", iconBg: "#FF3B30", iconEmoji: "🏥" },
      { id: "car_ins", label: "爱车险", iconBg: "#FF9500", iconEmoji: "🚗" },
      { id: "social", label: "社保", iconBg: "#34C759", iconEmoji: "📋" },
      { id: "car2", label: "车险", iconBg: "#007AFF", iconEmoji: "🚙" },
    ],
  },
];

interface CategoryManagementScreenProps {
  onBack: () => void;
  onAddCategory?: () => void;
}

export function CategoryManagementScreen({ onBack, onAddCategory }: CategoryManagementScreenProps) {
  // Default: all collapsed (empty set)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#F2F2F7" }}>
      <StatusBar time="18:48" />

      {/* Header */}
      <div className="flex items-center justify-between px-4 pb-3">
        <button onClick={onBack} style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="9" height="15" viewBox="0 0 9 15" fill="none">
            <path d="M8 1L1.5 7.5L8 14" stroke="#1C1C1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span style={{ fontSize: 17, fontWeight: 600, color: "#1C1C1E" }}>分类管理</span>
        <button onClick={onAddCategory} style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M7.5 1v13M1 7.5h13" stroke="#007AFF" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto mx-4 pb-6" style={{ scrollbarWidth: "none" }}>
        <div style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          {INITIAL_CATEGORIES.map((cat, idx) => {
            const expanded = expandedIds.has(cat.id);
            return (
              <div key={cat.id}>
                {idx > 0 && <div style={{ height: 0.5, background: "#F2F2F7", marginLeft: 50 }} />}

                {/* Row */}
                <button
                  className="w-full flex items-center gap-3 px-4 py-3"
                  style={{ background: "white" }}
                  onClick={() => toggle(cat.id)}
                >
                  <svg width="8" height="10" viewBox="0 0 8 10" fill="none" style={{
                    flexShrink: 0,
                    transform: expanded ? "rotate(90deg)" : "none",
                    transition: "transform 0.2s",
                  }}>
                    <path d="M1 1l6 4-6 4" stroke="#C7C7CC" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div style={{
                    width: 34, height: 34, borderRadius: 17,
                    background: cat.iconBg,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, flexShrink: 0,
                  }}>{cat.iconEmoji}</div>
                  <span style={{ flex: 1, fontSize: 15, color: "#1C1C1E", textAlign: "left" }}>{cat.label}</span>
                  <div style={{
                    width: 26, height: 26, borderRadius: 13,
                    border: "1.5px solid #C7C7CC",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <circle cx="2" cy="6" r="1.2" fill="#C7C7CC"/>
                      <circle cx="6" cy="6" r="1.2" fill="#C7C7CC"/>
                      <circle cx="10" cy="6" r="1.2" fill="#C7C7CC"/>
                    </svg>
                  </div>
                </button>

                {/* Sub-categories */}
                {expanded && (
                  <div style={{
                    background: "#FAFAFA",
                    padding: "8px 16px 12px 50px",
                    display: "flex", flexWrap: "wrap", gap: 16,
                  }}>
                    {cat.children.map((sub) => (
                      <div key={sub.id} className="flex flex-col items-center gap-1">
                        <div style={{
                          width: 44, height: 44, borderRadius: 22,
                          background: sub.iconBg,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 22,
                        }}>{sub.iconEmoji}</div>
                        <span style={{ fontSize: 10, color: "#3C3C43" }}>{sub.label}</span>
                      </div>
                    ))}
                    <div className="flex flex-col items-center gap-1">
                      <div style={{
                        width: 44, height: 44, borderRadius: 22,
                        background: "#E5E5EA",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M8 3v10M3 8h10" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </div>
                      <span style={{ fontSize: 10, color: "#8E8E93" }}>添加</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
