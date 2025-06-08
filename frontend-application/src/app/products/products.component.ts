import {Component, inject, signal} from '@angular/core';
import {NavbarComponent} from '../navbar/navbar.component';
import {Product} from '../model/Product';
import {ProductService} from '../product-service/product.service';
import {HttpHeaders} from '@angular/common/http';
import {catchError, of, tap} from 'rxjs';
import {ProductCardComponent} from '../product-card/product-card.component';
import {Router} from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [
    NavbarComponent,
    ProductCardComponent
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  productService = inject(ProductService);
  router = inject(Router);

  userRole: string | null = null;
  products = signal<Product[]>([]);

  onRoleChange(role: string | null) {
    this.userRole = role;
    console.log('Role received from navbar:', role);
  }

  ngOnInit() {
    this.productService.getProducts()
      .pipe(
        tap(products => console.log('Primite:', products)),
        catchError(err => {
          console.error('Eroare:', err);
          return of([]);
        })
      )
      .subscribe(products => this.products.set(products));
  }

  redirectToAddProduct() {
    this.router.navigate(['/products/add-product']);
  }
}
