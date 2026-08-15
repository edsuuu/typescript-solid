export type TransactionType = 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER_SENT' | 'TRANSFER_RECEIVED' | 'REFUND';

export interface ITransaction {
  id: string;
  amount: number;
  type: TransactionType;
}

export interface IAccount {
  accountNumber: string;
  balance: number;
  getAccountNumber(): string;
  getFormattedBalance(): string;
  getHistory(): ITransaction[];
  deposit(amount: number): void;
  withdraw(amount: number): void;
  transfer(destiny: IAccount, amount: number): void;
  refund(transactionId: string, amount: number): void;
}
