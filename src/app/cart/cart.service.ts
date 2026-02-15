import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  img?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly items = signal<CartItem[]>([]);
  private nextId = 1;

  readonly cartItems = this.items.asReadonly();

  readonly itemCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  readonly taxRate = 0.12;
  readonly tax = computed(() => Math.round(this.subtotal() * this.taxRate));
  readonly total = computed(() => this.subtotal() + this.tax());

  addItem(name: string, price: number, quantity = 1, img?: string): void {
    const current = this.items();
    const existing = current.find(
      (i) => i.name === name && i.price === price
    );
    if (existing) {
      this.items.set(
        current.map((i) =>
          i.id === existing.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      );
    } else {
      this.items.set([
        ...current,
        {
          id: `cart-${this.nextId++}`,
          name,
          price,
          quantity,
          img,
        },
      ]);
    }
  }

  removeItem(id: string): void {
    this.items.set(this.items().filter((i) => i.id !== id));
  }

  updateQuantity(id: string, quantity: number): void {
    if (quantity < 1) {
      this.removeItem(id);
      return;
    }
    this.items.set(
      this.items().map((i) =>
        i.id === id ? { ...i, quantity } : i
      )
    );
  }

  clearCart(): void {
    this.items.set([]);
  }
}
