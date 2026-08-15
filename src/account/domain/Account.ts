import { IAccount, ITransaction, TransactionType } from '../interfaces/types';
import { Transaction } from './Transaction';
import { CurrencyFormatter } from '../formatters/CurrencyFormatter';

export class Account implements IAccount {
  accountNumber: string;
  balance: number;
  private history: Transaction[];
  private transactionCounter: number;
  private currencyFormatter: CurrencyFormatter;

  public constructor(accountNumber: string, initialBalance: number, type: TransactionType = 'DEPOSIT') {
    this.accountNumber = accountNumber;
    this.transactionCounter = 1;
    this.currencyFormatter = new CurrencyFormatter();
    this.history = [new Transaction(this.generateTransactionId(), initialBalance, type)];
    this.balance = this.calculateBalance();
  }

  private generateTransactionId(): string {
    return `${this.accountNumber}-${String(this.transactionCounter++).padStart(6, '0')}`;
  }

  private calculateBalance(): number {
    const debitTypes: TransactionType[] = ['WITHDRAWAL', 'TRANSFER_SENT'];

    return Number(
      this.history
        .reduce((accumulator, current) => {
          let nextBalance: number;

          if (debitTypes.includes(current.type)) {
            nextBalance = accumulator - current.amount;
          } else {
            nextBalance = accumulator + current.amount;
          }

          return Number(nextBalance.toFixed(2));
        }, 0)
        .toFixed(2),
    );
  }

  public getAccountNumber(): string {
    return this.accountNumber;
  }

  public getFormattedBalance(): string {
    return this.currencyFormatter.format(this.balance);
  }

  public getHistory(): ITransaction[] {
    return this.history;
  }

  public deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('O valor do depósito deve ser positivo.');
    }

    this.history.push(new Transaction(this.generateTransactionId(), amount, 'DEPOSIT'));
    this.balance = this.calculateBalance();
  }

  public withdraw(amount: number): void {
    if (amount <= 0) {
      throw new Error('O valor do saque deve ser positivo.');
    }
    if (amount > this.balance) {
      throw new Error('Saldo insuficiente para realizar o saque.');
    }
    this.history.push(new Transaction(this.generateTransactionId(), amount, 'WITHDRAWAL'));
    this.balance = this.calculateBalance();
  }

  public transfer(destiny: IAccount, amount: number): void {
    if (amount <= 0) {
      throw new Error('O valor da transferência deve ser positivo.');
    }
    if (amount > this.balance) {
      throw new Error('Saldo insuficiente para realizar a transferência.');
    }

    this.history.push(new Transaction(this.generateTransactionId(), amount, 'TRANSFER_SENT'));
    this.balance = this.calculateBalance();

    if (destiny instanceof Account) {
      destiny.history.push(new Transaction(destiny.generateTransactionId(), amount, 'TRANSFER_RECEIVED'));
      destiny.balance = destiny.calculateBalance();
    }
  }

  public refund(transactionId: string, amount: number): void {
    const transaction = this.history.find((t) => t.id === transactionId);

    if (!transaction) {
      throw new Error('ID da transação não encontrado.');
    }
    if (amount <= 0) {
      throw new Error('O valor do reembolso deve ser positivo.');
    }
    if (amount > transaction.amount) {
      throw new Error('O valor do reembolso não pode ser maior que a transação original.');
    }

    this.history.push(new Transaction(this.generateTransactionId(), amount, 'REFUND'));
    this.balance = this.calculateBalance();
  }
}
