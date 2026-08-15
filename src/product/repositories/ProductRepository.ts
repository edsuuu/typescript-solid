import { IProductRepository } from '../interfaces/IProductRepository';
import { IProduct } from '../interfaces/types';

export class ProductRepository implements IProductRepository {
  private products: Map<string, IProduct>;

  public constructor() {
    this.products = new Map();
  }

  public save(product: IProduct): void {
    this.products.set(product.id, product);
  }

  public findById(id: string): IProduct | undefined {
    return this.products.get(id);
  }

  public findAll(): IProduct[] {
    return Array.from(this.products.values());
  }

  public delete(id: string): void {
    this.products.delete(id);
  }
}
