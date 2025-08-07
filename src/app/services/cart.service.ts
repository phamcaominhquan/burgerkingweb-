import {Product} from '../models/product.model';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: Product[] = [];

  constructor() {
    const saved = localStorage.getItem('cart');
    if (saved) {
      this.items = JSON.parse(saved);
    }
  }

  private saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  getItems(): Product[] {
    return this.items;
  }

  addToCart(product: Product) {
    const existing = this.items.find(p => p.id === product.id);
    if (existing) {
      existing.quantity! += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.saveToStorage();
  }

  increase(id: number) {
    const item = this.items.find(p => p.id === id);
    if (item) {
      item.quantity!++;
      this.saveToStorage();
    }
  }

  decrease(id: number) {
    const item = this.items.find(p => p.id === id);
    if (item && item.quantity! > 1) {
      item.quantity!--;
    } else {
      this.items = this.items.filter(p => p.id !== id);
    }
    this.saveToStorage();
  }

  getTotal(): number {
    return this.items.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
  }
}
