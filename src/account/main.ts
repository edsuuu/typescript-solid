import { AccountService } from './services/AccountService';
import { AccountRepository } from './repositories/AccountRepository';
import { ITransaction } from './interfaces/types';

const repository = new AccountRepository();
const accountService = new AccountService(repository);

console.log('\nOPERAÇÕES NA CONTA A (Número: 001)\n');

const accountA = accountService.createAccount('001', 100);

accountService.deposit('001', 50.22);
console.log('Depósito de R$ 50,22 realizado');

accountService.deposit('001', 124.8);
console.log('Depósito de R$ 124,80 realizado');

console.log(`Saldo Atual: ${accountA.getFormattedBalance()}\n`);

accountService.withdraw('001', 30);
console.log('Saque de R$ 30,00 realizado');
console.log(`Saldo Atualizado: ${accountA.getFormattedBalance()}\n`);

console.log('TRANSFERÊNCIA DE A PARA B (R$ 75,00)\n');

const accountB = accountService.createAccount('002', 50);

accountService.transfer('001', '002', 75);
console.log('Transferência realizada com sucesso');
console.log(`Saldo Conta A: ${accountA.getFormattedBalance()}`);
console.log(`Saldo Conta B: ${accountB.getFormattedBalance()}\n`);

console.log('REEMBOLSO PROCESSADO (ID da Transação de Saque)\n');

const withdrawalTransaction = accountA.getHistory().find((t: ITransaction) => t.type === 'WITHDRAWAL');

if (withdrawalTransaction) {
  accountService.refund('001', withdrawalTransaction.id, 30);
  console.log(`Reembolso de R$ 30,00 (ID: ${withdrawalTransaction.id}) realizado`);
  console.log(`Saldo Conta A após reembolso: ${accountA.getFormattedBalance()}\n`);
}

console.log('HISTÓRICO DA CONTA A\n');
console.table(accountA.getHistory());
console.log(`Saldo Final: ${accountA.getFormattedBalance()}\n`);

console.log('HISTÓRICO DA CONTA B\n');
console.table(accountB.getHistory());
console.log(`Saldo Final: ${accountB.getFormattedBalance()}\n`);

console.log('RESUMO DAS CONTAS\n');
console.table(
  accountService.getAllAccounts().map((account) => ({
    Conta: account.accountNumber,
    Saldo: account.getFormattedBalance(),
  })),
);
