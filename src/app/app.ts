import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgIf, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from './cart/cart.service';

export type ProductFilter = 'all' | 'new' | 'top-rated' | 'clean-beauty';

export interface BestSellerProduct {
  name: string;
  price: number;
  priceNew: string;
  priceOld: string;
  discount: string;
  stars: string;
  ratingCount: string;
  sold: string;
  badge: 'new' | 'seller' | 'rated' | null;
  img: string;
  cleanBeauty: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, DecimalPipe, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'my-first-angular-shop';
  searchExpanded = false;
  searchQuery = '';
  cartOpen = false;
  showCheckout = false;
  showThankYou = false;
  activeFilter: ProductFilter = 'all';

  @ViewChild('searchBarRef') searchBarRef!: ElementRef<HTMLElement>;

  constructor(public cart: CartService) {}

  readonly products: BestSellerProduct[] = [
    { name: 'Vitamin C Brightening Serum', price: 1350, priceNew: '₱1,350', priceOld: '₱1,800', discount: '-25%', stars: '★★★★★', ratingCount: '(2.4k)', sold: '3,240', badge: 'new', img: '/assets/images/Vitamin C Brightening Serum.png', cleanBeauty: true },
    { name: 'Hyaluronic Acid Moisturizer', price: 980, priceNew: '₱980', priceOld: '₱1,400', discount: '-30%', stars: '★★★★★', ratingCount: '(3.1k)', sold: '5,670', badge: 'seller', img: '/assets/images/Hyaluronic Acid Moisturizer.png', cleanBeauty: false },
    { name: 'Rose Petal Face Mist', price: 620, priceNew: '₱620', priceOld: '₱850', discount: '-27%', stars: '★★★★☆', ratingCount: '(1.8k)', sold: '2,340', badge: null, img: '/assets/images/Rose Petal Face Mist.png', cleanBeauty: true },
    { name: 'Green Tea Clay Mask', price: 750, priceNew: '₱750', priceOld: '₱1,100', discount: '-32%', stars: '★★★★★', ratingCount: '(4.2k)', sold: '6,890', badge: 'rated', img: '/assets/images/Green Tea Clay Mask.png', cleanBeauty: true },
    { name: 'Nude Lipstick Collection', price: 1200, priceNew: '₱1,200', priceOld: '₱1,600', discount: '-25%', stars: '★★★★☆', ratingCount: '(2.5k)', sold: '4,120', badge: null, img: '/assets/images/Nude Lipstick Collection.png', cleanBeauty: false },
    { name: 'Matcha Face Cleanser', price: 580, priceNew: '₱580', priceOld: '₱750', discount: '-23%', stars: '★★★★★', ratingCount: '(1.9k)', sold: '2,780', badge: 'new', img: '/assets/images/Matcha Face Cleanser.png', cleanBeauty: true },
    { name: 'Glow Essence Bundle', price: 2100, priceNew: '₱2,100', priceOld: '₱3,200', discount: '-34%', stars: '★★★★☆', ratingCount: '(1.3k)', sold: '1,560', badge: null, img: '/assets/images/Glow Essence Bundle.png', cleanBeauty: false },
    { name: 'SPF 50 Sunscreen', price: 850, priceNew: '₱850', priceOld: '₱1,200', discount: '-29%', stars: '★★★★★', ratingCount: '(5.8k)', sold: '8,450', badge: 'seller', img: '/assets/images/SPF 50 Sunscreen.png', cleanBeauty: true },
  ];

  get filteredProducts(): BestSellerProduct[] {
    let list: BestSellerProduct[];
    switch (this.activeFilter) {
      case 'new':
        list = this.products.filter(p => p.badge === 'new');
        break;
      case 'top-rated':
        list = this.products.filter(p => p.badge === 'rated' || p.badge === 'seller');
        break;
      case 'clean-beauty':
        list = this.products.filter(p => p.cleanBeauty);
        break;
      default:
        list = this.products;
    }
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(p => p.name.toLowerCase().includes(q));
  }

  setFilter(filter: ProductFilter): void {
    this.activeFilter = filter;
  }

  toggleSearch(): void {
    this.searchExpanded = !this.searchExpanded;
  }

  closeSearch(): void {
    this.searchExpanded = false;
    this.searchQuery = '';
  }

  onSearchBarFocusOut(event: FocusEvent): void {
    const el = this.searchBarRef?.nativeElement;
    const next = event.relatedTarget as Node | null;
    if (next && el?.contains(next)) return;
    this.closeSearch();
  }

  addToCart(product: BestSellerProduct): void {
    this.cart.addItem(product.name, product.price, 1, product.img);
    this.cartOpen = true;
  }

  toggleCart(): void {
    this.cartOpen = !this.cartOpen;
  }

  closeCart(): void {
    this.cartOpen = false;
  }

  goToCheckout(): void {
    this.cartOpen = false;
    this.showCheckout = true;
  }

  backFromCheckout(): void {
    this.showCheckout = false;
  }

  placeOrder(): void {
    this.cart.clearCart();
    this.showCheckout = false;
    this.showThankYou = true;
  }

  dismissThankYou(): void {
    this.showThankYou = false;
  }
}