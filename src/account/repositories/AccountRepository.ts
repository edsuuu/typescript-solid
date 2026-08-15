import { IAccountRepository } from '../interfaces/IAccountRepository';
import { IAccount } from '../interfaces/types';

export class AccountRepository implements IAccountRepository {
  private accounts: Map<string, IAccount>;

  public constructor() {
    this.accounts = new Map();
  }

  public save(account: IAccount): void {
    this.accounts.set(account.accountNumber, account);
  }

  public findByAccountNumber(accountNumber: string): IAccount | undefined {
    return this.accounts.get(accountNumber);
  }

  public getAll(): IAccount[] {
    return Array.from(this.accounts.values());
  }
}
