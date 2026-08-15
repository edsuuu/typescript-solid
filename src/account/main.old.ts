type TransactionType = 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER_SENT' | 'TRANSFER_RECEIVED' | 'REFUND';

type Transaction = {
  id: string;
  amount: number;
  type: TransactionType;
};

class Account {
  private history: Transaction[];
  private balance: number;
  private accountNumber: string;
  private transactionCounter: number;

  public constructor(accountNumber: string, initialBalance: number, type: TransactionType = 'DEPOSIT') {
    this.accountNumber = accountNumber;
    this.transactionCounter = 1;
    this.history = [
      {
        id: this.generateTransactionId(),
        amount: initialBalance,
        type: type,
      },
    ];
    this.balance = this.getBalance();
  }

  private generateTransactionId(): string {
    return `${this.accountNumber}-${String(this.transactionCounter++).padStart(6, '0')}`;
  }

  private getBalance(): number {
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

  private formatCurrency(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }

  public getAccountNumber(): string {
    return this.accountNumber;
  }

  public getFormattedBalance(): string {
    return this.formatCurrency(this.balance);
  }

  public getHistory(): Transaction[] {
    return this.history;
  }

  public deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('O valor do depósito deve ser positivo.');
    }

    this.history.push({ id: this.generateTransactionId(), amount, type: 'DEPOSIT' });
    this.balance = this.getBalance();
  }

  public withdraw(amount: number): void {
    if (amount <= 0) {
      throw new Error('O valor do saque deve ser positivo.');
    }
    if (amount > this.balance) {
      throw new Error('Saldo insuficiente para realizar o saque.');
    }
    this.history.push({ id: this.generateTransactionId(), amount: amount, type: 'WITHDRAWAL' });
    this.balance = this.getBalance();
  }

  public transfer(destiny: Account, amount: number): void {
    if (amount <= 0) {
      throw new Error('O valor da transferência deve ser positivo.');
    }
    if (amount > this.balance) {
      throw new Error('Saldo insuficiente para realizar a transferência.');
    }

    this.history.push({ id: this.generateTransactionId(), amount: amount, type: 'TRANSFER_SENT' });
    this.balance = this.getBalance();

    destiny.history.push({ id: destiny.generateTransactionId(), amount: amount, type: 'TRANSFER_RECEIVED' });
    destiny.balance = destiny.getBalance();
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

    this.history.push({ id: this.generateTransactionId(), amount: amount, type: 'REFUND' });
    this.balance = this.getBalance();
  }
}

const accountA = new Account('001', 100);
const accountB = new Account('002', 50);

console.log('\nOPERAÇÕES NA CONTA A (Número: 001)\n');

accountA.deposit(50.22);
console.log('Depósito de R$ 50,22 realizado');

accountA.deposit(124.8);
console.log('Depósito de R$ 124,80 realizado');

console.log(`Saldo Atual: ${accountA.getFormattedBalance()}\n`);

accountA.withdraw(30);
console.log('Saque de R$ 30,00 realizado');
console.log(`Saldo Atualizado: ${accountA.getFormattedBalance()}\n`);

console.log('TRANSFERÊNCIA DE A PARA B (R$ 75,00)\n');

accountA.transfer(accountB, 75);
console.log('Transferência realizada com sucesso');
console.log(`Saldo Conta A: ${accountA.getFormattedBalance()}`);
console.log(`Saldo Conta B: ${accountB.getFormattedBalance()}\n`);

console.log('REEMBOLSO PROCESSADO (ID da Transação de Saque)\n');

const withdrawalTransaction = accountA.getHistory().find((t) => t.type === 'WITHDRAWAL');

if (withdrawalTransaction) {
  accountA.refund(withdrawalTransaction.id, 30);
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
console.table([
  {
    Conta: 'A (001)',
    Saldo: accountA.getFormattedBalance(),
  },
  {
    Conta: 'B (002)',
    Saldo: accountB.getFormattedBalance(),
  },
]);
