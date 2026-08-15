import { ProductService } from './services/ProductService';
import { ProductRepository } from './repositories/ProductRepository';

const repository = new ProductRepository();
const productService = new ProductService(repository);

console.log('\n=== MÓDULO DE PRODUTOS (CLEAN CODE) ===\n');

console.log('CRIANDO PRODUTOS\n');
const laptop = productService.createProduct('P001', 'Laptop', 3500.0, 5);
const mouse = productService.createProduct('P002', 'Mouse', 150.0, 20);
const keyboard = productService.createProduct('P003', 'Teclado Mecânico', 450.0, 8);

console.log(`${laptop.name} - ${laptop.getFormattedPrice()} - Estoque: ${laptop.quantity}\n`);
console.log(`${mouse.name} - ${mouse.getFormattedPrice()} - Estoque: ${mouse.quantity}\n`);
console.log(`${keyboard.name} - ${keyboard.getFormattedPrice()} - Estoque: ${keyboard.quantity}\n`);

console.log('ATUALIZANDO ESTOQUES\n');
productService.decreaseStock('P001', 2);
console.log(`Laptop: Venda de 2 unidades - Estoque atual: ${laptop.quantity}\n`);

productService.increaseStock('P002', 10);
console.log(`Mouse: Recebimento de 10 unidades - Estoque atual: ${mouse.quantity}\n`);

console.log('LISTANDO TODOS OS PRODUTOS\n');
console.table(
  productService.getAllProducts().map((p) => ({
    'ID': p.id,
    'Produto': p.name,
    'Preço': p.getFormattedPrice(),
    'Estoque': p.quantity,
  })),
);

console.log('\nPRODUTOS COM ESTOQUE BAIXO (≤ 10 unidades)\n');
const lowStockProducts = productService.getProductsLowStock(10);
console.table(
  lowStockProducts.map((p) => ({
    'ID': p.id,
    'Produto': p.name,
    'Preço': p.getFormattedPrice(),
    'Estoque': p.quantity,
  })),
);

console.log('');
