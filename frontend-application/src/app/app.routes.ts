import { Routes } from '@angular/router';
import {OrdersComponent} from './orders/orders.component';
import {CartComponent} from './cart/cart.component';
import {ProductsComponent} from './products/products.component';
import {RegisterComponent} from './register/register.component';
import {LoginComponent} from './login/login.component';
import {ProductFormComponent} from './product-form/product-form.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'cart', component: CartComponent },
  { path: 'orders', component: OrdersComponent },
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products/add-product', component: ProductFormComponent},
  { path: 'products/edit-product/:id', component: ProductFormComponent }
];
