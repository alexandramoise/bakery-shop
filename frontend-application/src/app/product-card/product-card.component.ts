import {Component, computed, inject, Input, signal} from '@angular/core';
import {Product} from '../model/Product';
import {OrderItem} from '../model/OrderItem';
import {CartService} from '../cart-service/cart.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
  standalone: true
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() userRole: string | null = null;

  quantity = signal(0);

  cartService = inject(CartService);
  router = inject(Router);

  increase() {
    this.quantity.update(q => q + 1);
  }

  decrease() {
    this.quantity.update(q => (q > 1 ? q - 1 : 0));
  }

  addToCart() {
    console.log(`Adăugat în coș: ${this.product.name}, cantitate: ${this.quantity()}`);

    if(this.quantity() != 0) {
      const orderItem: OrderItem = {
        productId: this.product.id,
        productName: this.product.name,
        quantity: this.quantity(),
        price: this.product.price
      };

      this.cartService.addToCart(orderItem);

      this.router.navigate(['/cart']);
    }
  }

  imageUrl = computed(() => {
    const desc = this.product.description?.toLowerCase() ?? '';

    if (desc.includes('ecler')) {
      return 'assets/images/ecler.jpg';
    } else if (desc.includes('tort')) {
      return 'assets/images/tort.jpg';
    } else if (desc.includes('fursec')) {
      return 'assets/images/fursec.jpg';
    } else if (desc.includes('ciocolată')) {
      return 'assets/images/amandina.jpg';
    } else {
      return 'assets/images/default.jpg';
    }
  });

  redirectToEditProduct(id: number) {
    this.router.navigate(['/products/edit-product', id]);
  }
}
