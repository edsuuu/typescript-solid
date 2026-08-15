import { IProduct } from './types';

export interface IProductRepository {
  save(product: IProduct): void;
  findById(id: string): IProduct | undefined;
  findAll(): IProduct[];
  delete(id: string): void;
}
