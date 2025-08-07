import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {

  items: Product[] = [];

  constructor(private cartService: CartService) {
    this.loadCart();
  }

  loadCart(): void {
    this.items = this.cartService.getItems();
  }

  get total(): number {
    return this.cartService.getTotal();
  }

  increase(id: number) {
    this.cartService.increase(id);
    this.loadCart();
  }

  decrease(id: number) {
    this.cartService.decrease(id);
    this.loadCart();
  }
}
