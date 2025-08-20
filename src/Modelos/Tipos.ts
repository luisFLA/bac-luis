export type CoopContextType = {
  balance: number;
  transactions: string[];
  addFunds: (amount?: number) => void;
  transfer: (amount: number) => boolean;
};
