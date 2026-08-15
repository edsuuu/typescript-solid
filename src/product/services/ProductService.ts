import { IProductRepository } from '../interfaces/IProductRepository';
import { IProduct } from '../interfaces/types';
import { Product } from '../domain/Product';

export class ProductService {
  private repository: IProductRepository;

  public constructor(repository: IProductRepository) {
    this.repository = repository;
  }

  public createProduct(id: string, name: string, price: number, quantity: number): IProduct {
    const product = new Product(id, name, price, quantity);
    this.repository.save(product);
    return product;
  }

  public getProduct(id: string): IProduct {
    const product = this.repository.findById(id);
    if (!product) {
      throw new Error(`Produto com ID ${id} não encontrado.`);
    }
    return product;
  }

  public updateStock(id: string, quantity: number): void {
    const product = this.getProduct(id);

    if (quantity > product.quantity) {
      product.increaseQuantity(quantity - product.quantity);
    } else if (quantity < product.quantity) {
      product.decreaseQuantity(product.quantity - quantity);
    }

    this.repository.save(product);
  }

  public decreaseStock(id: string, amount: number): void {
    const product = this.getProduct(id);
    product.decreaseQuantity(amount);
    this.repository.save(product);
  }

  public increaseStock(id: string, amount: number): void {
    const product = this.getProduct(id);
    product.increaseQuantity(amount);
    this.repository.save(product);
  }

  public deleteProduct(id: string): void {
    const product = this.getProduct(id);
    this.repository.delete(product.id);
  }

  public getAllProducts(): IProduct[] {
    return this.repository.findAll();
  }

  public getProductsLowStock(threshold: number): IProduct[] {
    return this.getAllProducts().filter((p) => p.quantity <= threshold);
  }
}
