import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CartService } from '../cart/cart.service';

@Component({
  selector: 'app-products',
  imports: [NgFor, NgIf],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = [
    { name: 'Laptop', price: 45000, available: true },
    { name: 'Phone', price: 15000, available: false },
    { name: 'Headphones', price: 2000, available: true },
    { name: 'Keyboard', price: 1200, available: true },
  ];

  constructor(private cart: CartService) {}

  addToCart(product: { name: string; price: number }) {
    this.cart.addItem(product.name, product.price, 1);
  }
}
