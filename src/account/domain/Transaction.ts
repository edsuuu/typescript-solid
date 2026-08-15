import { ITransaction, TransactionType } from '../interfaces/types';

export class Transaction implements ITransaction {
  id: string;
  amount: number;
  type: TransactionType;

  public constructor(id: string, amount: number, type: TransactionType) {
    this.id = id;
    this.amount = amount;
    this.type = type;
  }
}
