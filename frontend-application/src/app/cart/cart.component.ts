import {Component, computed, inject, signal} from '@angular/core';
import {CartService} from '../cart-service/cart.service';
import {NavbarComponent} from '../navbar/navbar.component';
import {DecimalPipe, CommonModule} from '@angular/common'
import {Order} from '../model/Order';
import {OrderService} from '../order-service/order.service';
import {OrderItem} from '../model/OrderItem';
import {Router} from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [
    NavbarComponent,
    DecimalPipe,
    CommonModule
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})

export class CartComponent {
  cartService = inject(CartService);
  orderService = inject(OrderService);
  router = inject(Router);

  items = this.cartService.items;
  userId : number | null = null;
  order = signal<{userId: number, items: OrderItem[]}>({userId: 0, items: []});

  onUserIdChange($event: number | null) {
    this.userId = $event;
    console.log('user id received from navbar:', $event);
  }

  total = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity * item.price, 0)
  );

  increase(id: number) {
    const item = this.items().find(i => i.productId === id);
    if (item && item.quantity < 10) {
      this.cartService.updateQuantity(id, item.quantity + 1);
    }
  }

  decrease(id: number) {
    const item = this.items().find(i => i.productId === id);
    if (item && item.quantity > 1) {
      this.cartService.updateQuantity(id, item.quantity - 1);
    }
  }

  remove(id: number) {
    this.cartService.removeFromCart(id);
  }

  clearCart() {
    this.cartService.clearCart();
  }

  placeOrder() {
    if (this.userId !== null) {
      this.order.set({
        userId: this.userId,
        items: this.items()
      });

      console.log(this.order());
      this.orderService.placeOrder(this.order()).subscribe({
        next: res => {
          console.log('Comanda plasata cu succes:', res);
          setTimeout(() => this.clearCart(), 1000);
          setTimeout(() => this.router.navigate(['/orders']), 1500);
        },
        error: err => {
          console.error('Eroare la plasarea comenzii:', err);
        }
      });
    }
  }
}
