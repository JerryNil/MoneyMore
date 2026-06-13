export type TransactionType = "expense" | "income" | "transfer";

export interface Transaction {
  id: string;
  ledgerId: string;
  type: TransactionType;
  category: string;
  subcategory: string;
  iconEmoji: string;
  iconBg: string;
  amount: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  note: string;
}

export interface Ledger {
  id: string;
  name: string;
  color: string;
}

export interface AppData {
  ledgers: Ledger[];
  activeLedgerId: string;
  transactions: Transaction[];
}
