import { IProduct } from '../interfaces/types';
import { PriceFormatter } from '../formatters/PriceFormatter';

export class Product implements IProduct {
  id: string;
  name: string;
  price: number;
  quantity: number;
  private priceFormatter: PriceFormatter;

  public constructor(id: string, name: string, price: number, quantity: number) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.priceFormatter = new PriceFormatter();

    this.validateProduct();
  }

  private validateProduct(): void {
    if (!this.id || this.id.trim() === '') {
      throw new Error('ID do produto não pode ser vazio.');
    }
    if (!this.name || this.name.trim() === '') {
      throw new Error('Nome do produto não pode ser vazio.');
    }
    if (this.price <= 0) {
      throw new Error('Preço do produto deve ser positivo.');
    }
    if (this.quantity < 0) {
      throw new Error('Quantidade não pode ser negativa.');
    }
  }

  public getFormattedPrice(): string {
    return this.priceFormatter.format(this.price);
  }

  public decreaseQuantity(amount: number): void {
    if (amount <= 0) {
      throw new Error('A quantidade a diminuir deve ser positiva.');
    }
    if (amount > this.quantity) {
      throw new Error('Quantidade insuficiente em estoque.');
    }

    this.quantity -= amount;
  }

  public increaseQuantity(amount: number): void {
    if (amount <= 0) {
      throw new Error('A quantidade a aumentar deve ser positiva.');
    }

    this.quantity += amount;
  }
}
