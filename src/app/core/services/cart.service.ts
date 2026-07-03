import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { CartItem, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.load());
  readonly items$ = this.itemsSubject.asObservable();
  readonly count$ = this.items$.pipe(map(items => items.reduce((sum, item) => sum + item.quantity, 0)));
  readonly subtotal$ = this.items$.pipe(map(items => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)));

  add(product: Product, quantity = 1): void {
    const items = [...this.itemsSubject.value];
    const existing = items.find(item => item.product.id === product.id);
    existing ? existing.quantity += quantity : items.push({ product, quantity });
    this.commit(items);
  }
  update(productId: number, quantity: number): void {
    const items = quantity <= 0 ? this.itemsSubject.value.filter(i => i.product.id !== productId) : this.itemsSubject.value.map(i => i.product.id === productId ? { ...i, quantity } : i);
    this.commit(items);
  }
  remove(productId: number): void { this.commit(this.itemsSubject.value.filter(i => i.product.id !== productId)); }
  clear(): void { this.commit([]); }
  totals(subtotal: number) { const tax = Math.round(subtotal * 0.05); const delivery = subtotal > 499 || subtotal === 0 ? 0 : 49; return { tax, delivery, grand: subtotal + tax + delivery }; }
  private commit(items: CartItem[]): void { this.itemsSubject.next(items); localStorage.setItem('cart', JSON.stringify(items)); }
  private load(): CartItem[] { try { return JSON.parse(localStorage.getItem('cart') || '[]') as CartItem[]; } catch { return []; } }
}
