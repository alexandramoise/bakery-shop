import { Component, OnInit, signal, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {ProductService} from '../product-service/product.service';
import {FormsModule} from '@angular/forms';
import {NavbarComponent} from '../navbar/navbar.component';
import {Order} from '../model/Order';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  imports: [
    FormsModule,
    NavbarComponent,
    CommonModule
  ],
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  productId: number | null = null;

  name = signal('');
  description = signal('');
  price = signal<number>(0);

  loading = signal(false);
  error = signal<string | null>(null);
  roleSignal = signal<string | null>(null);
  orders = signal<Order[]>([]);

  onRoleChange($event: string | null) {
    this.roleSignal.set($event);
    console.log('role received from navbar:', $event);
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.productId = idParam ? +idParam : null;

      if (this.productId) {
        this.loadProduct(this.productId);
      }
    });
  }

  loadProduct(id: number) {
    this.loading.set(true);
    this.productService.getProductById(id).subscribe({
      next: product => {
        this.name.set(product.name);
        this.description.set(product.description);
        this.price.set(product.price);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Produsul nu a putut fi încărcat.');
        this.loading.set(false);
      }
    });
  }

  onSubmit(form: any) {
    if (form.invalid) return;

    this.loading.set(true);
    this.error.set(null);

    const productData = {
      name: this.name(),
      description: this.description(),
      price: this.price(),
    };

    if (this.productId) {
      this.productService.updateProduct(this.productId, productData).subscribe({
        next: () => {
          this.loading.set(false);
          this.router.navigate(['/products']);
        },
        error: () => {
          this.error.set('Eroare la actualizarea produsului.');
          this.loading.set(false);
        }
      });
    } else {
      this.productService.createProduct(productData).subscribe({
        next: () => {
          this.loading.set(false);
          this.router.navigate(['/products']);
        },
        error: () => {
          this.error.set('Eroare la crearea produsului.');
          this.loading.set(false);
        }
      });
    }
  }
}
