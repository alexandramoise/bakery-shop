import { Injectable, signal, effect } from '@angular/core';
import {OrderItem} from '../model/OrderItem';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private itemsSignal = signal<OrderItem[]>(this.loadCart());

  constructor() {
    effect(() => {
      sessionStorage.setItem('cart', JSON.stringify(this.itemsSignal()));
    });
  }

  get items() {
    return this.itemsSignal.asReadonly();
  }

  private loadCart(): OrderItem[] {
    const data = sessionStorage.getItem('cart');
    return data ? JSON.parse(data) : [];
  }

  addToCart(newItem: OrderItem) {
    const currentItems = [...this.itemsSignal()];
    const existing = currentItems.find(i => i.productId === newItem.productId);

    if (existing) {
      existing.quantity += newItem.quantity;
    } else {
      currentItems.push({ ...newItem });
    }

    this.itemsSignal.set(currentItems);
  }

  updateQuantity(productId: number, quantity: number) {
    const updatedItems = this.itemsSignal().map(item =>
      item.productId === productId ? { ...item, quantity } : item
    );
    this.itemsSignal.set(updatedItems);
  }

  removeFromCart(productId: number) {
    const filtered = this.itemsSignal().filter(item => item.productId !== productId);
    this.itemsSignal.set(filtered);
  }

  clearCart() {
    this.itemsSignal.set([]);
    sessionStorage.removeItem('cart');
  }
}
