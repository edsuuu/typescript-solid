export interface IProduct {
  id: string;
  name: string;
  price: number;
  quantity: number;
  getFormattedPrice(): string;
  decreaseQuantity(amount: number): void;
  increaseQuantity(amount: number): void;
}
