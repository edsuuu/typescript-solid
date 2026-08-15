import { IAccountRepository } from '../interfaces/IAccountRepository';
import { Account } from '../domain/Account';
import { IAccount } from '../interfaces/types';

export class AccountService {
  private repository: IAccountRepository;

  public constructor(repository: IAccountRepository) {
    this.repository = repository;
  }

  public createAccount(accountNumber: string, initialBalance: number): IAccount {
    const account = new Account(accountNumber, initialBalance);
    this.repository.save(account);
    return account;
  }

  public getAccount(accountNumber: string): IAccount {
    const account = this.repository.findByAccountNumber(accountNumber);
    if (!account) {
      throw new Error(`Conta ${accountNumber} não encontrada.`);
    }
    return account;
  }

  public deposit(accountNumber: string, amount: number): void {
    const account = this.getAccount(accountNumber);
    account.deposit(amount);
    this.repository.save(account);
  }

  public withdraw(accountNumber: string, amount: number): void {
    const account = this.getAccount(accountNumber);
    account.withdraw(amount);
    this.repository.save(account);
  }

  public transfer(sourceAccountNumber: string, destinyAccountNumber: string, amount: number): void {
    const sourceAccount = this.getAccount(sourceAccountNumber);
    const destinyAccount = this.getAccount(destinyAccountNumber);
    sourceAccount.transfer(destinyAccount, amount);
    this.repository.save(sourceAccount);
    this.repository.save(destinyAccount);
  }

  public refund(accountNumber: string, transactionId: string, amount: number): void {
    const account = this.getAccount(accountNumber);
    account.refund(transactionId, amount);
    this.repository.save(account);
  }

  public getAllAccounts(): IAccount[] {
    return this.repository.getAll();
  }
}
