import { IAccount } from './types';

export interface IAccountRepository {
  save(account: IAccount): void;
  findByAccountNumber(accountNumber: string): IAccount | undefined;
  getAll(): IAccount[];
}
