import { useState, useEffect } from "react";
import { LedgerScreen } from "./components/LedgerScreen";
import { AssetsScreen } from "./components/AssetsScreen";
import { StatisticsScreen } from "./components/StatisticsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { AddRecordModal } from "./components/AddRecordModal";
import { CategoryManagementScreen } from "./components/CategoryManagementScreen";
import { LedgerSwitchScreen } from "./components/LedgerSwitchScreen";
import { BottomTabBar } from "./components/BottomTabBar";
import { loadAppData, saveAppData } from "./data/mockData";
import type { AppData, Transaction } from "./data/types";

type Tab = "ledger" | "assets" | "statistics";
type Page = "main" | "profile" | "ledgerSwitch" | "categoryManagement";

export default function App() {
  const [appData, setAppData] = useState<AppData>(() => loadAppData());
  const [tab, setTab] = useState<Tab>("ledger");
  const [page, setPage] = useState<Page>("main");
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => { saveAppData(appData); }, [appData]);

  const activeLedger = appData.ledgers.find(l => l.id === appData.activeLedgerId) ?? appData.ledgers[0];
  const activeTxs = appData.transactions.filter(t => t.ledgerId === appData.activeLedgerId);

  function addTransaction(tx: Omit<Transaction, "id" | "ledgerId">) {
    const newTx: Transaction = { ...tx, id: `tx_${Date.now()}`, ledgerId: appData.activeLedgerId };
    setAppData(d => ({ ...d, transactions: [...d.transactions, newTx] }));
  }

  function switchLedger(id: string) {
    setAppData(d => ({ ...d, activeLedgerId: id }));
    setPage("main");
  }

  function addLedger() {
    const id = `ledger_${Date.now()}`;
    setAppData(d => ({
      ...d,
      ledgers: [...d.ledgers, { id, name: "新账本", color: "#34C759" }],
    }));
    setPage("ledgerSwitch");
  }

  return (
    <div className="flex items-center justify-center min-h-screen" style={{ background: "#E5E5EA" }}>
      {/* iPhone 390×844 frame */}
      <div style={{
        width: 390, height: 844, position: "relative", overflow: "hidden",
        borderRadius: 54,
        boxShadow: "0 0 0 12px #1C1C1E, 0 0 0 13px #3C3C43, 0 30px 80px rgba(0,0,0,0.5)",
        background: "#F2F2F7", flexShrink: 0,
      }}>
        {/* Notch */}
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 126, height: 34, background: "#1C1C1E",
          borderRadius: "0 0 22px 22px", zIndex: 100,
        }} />

        {/* Content */}
        <div style={{ position: "absolute", inset: 0, paddingTop: 14 }}>
          {page === "profile" ? (
            <ProfileScreen onBack={() => setPage("main")} />

          ) : page === "ledgerSwitch" ? (
            <LedgerSwitchScreen
              ledgers={appData.ledgers}
              activeLedgerId={appData.activeLedgerId}
              onBack={() => setPage("main")}
              onSelect={switchLedger}
              onAdd={addLedger}
            />

          ) : page === "categoryManagement" ? (
            <CategoryManagementScreen
              onBack={() => setPage("main")}
              onAddCategory={() => {}}
            />

          ) : (
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <div style={{ position: "absolute", inset: 0 }}>
                {tab === "ledger" && (
                  <LedgerScreen
                    ledgerName={activeLedger?.name ?? "账本"}
                    transactions={activeTxs}
                    onSwitchLedger={() => setPage("ledgerSwitch")}
                    onProfile={() => setPage("profile")}
                    onAdd={() => setShowAdd(true)}
                  />
                )}
                {tab === "assets" && (
                  <AssetsScreen
                    transactions={activeTxs}
                    onProfile={() => setPage("profile")}
                  />
                )}
                {tab === "statistics" && (
                  <StatisticsScreen
                    transactions={activeTxs}
                    onProfile={() => setPage("profile")}
                  />
                )}
              </div>

              {showAdd && (
                <div style={{ position: "absolute", inset: 0, zIndex: 50 }}>
                  <AddRecordModal
                    onClose={() => setShowAdd(false)}
                    onSave={(tx) => { addTransaction(tx); setShowAdd(false); }}
                    onCategoryManage={() => { setShowAdd(false); setPage("categoryManagement"); }}
                  />
                </div>
              )}

              <BottomTabBar active={tab} onChange={setTab} />
            </div>
          )}
        </div>

        {/* Home indicator */}
        <div style={{
          position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
          width: 134, height: 5, background: "#1C1C1E",
          borderRadius: 3, opacity: 0.2, zIndex: 99,
        }} />
      </div>
    </div>
  );
}
