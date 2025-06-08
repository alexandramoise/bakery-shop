import {Component, computed, effect, inject, signal} from '@angular/core';
import {NavbarComponent} from "../navbar/navbar.component";
import {Order} from '../model/Order';
import {catchError, of, tap} from 'rxjs';
import {OrderService} from '../order-service/order.service';
import {CommonModule, CurrencyPipe, DatePipe} from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [
    NavbarComponent,
    DatePipe,
    CurrencyPipe,
    CommonModule
  ],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent {
  private orderService = inject(OrderService);

  private userIdSignal = signal<number | null>(null);
  private roleSignal = signal<string | null>(null);

  orders = signal<Order[]>([]);

  onUserIdChange($event: number | null) {
    this.userIdSignal.set($event);
    console.log('user id received from navbar:', $event);
  }

  onRoleChange($event: string | null) {
    this.roleSignal.set($event);
    console.log('role received from navbar:', $event);
  }

  constructor() {
    effect(() => {
      const userId = this.userIdSignal();
      const role = this.roleSignal();

      if (userId == null || role == null) {
        this.orders.set([]);
        return;
      }

      let orders$;

      if (role === 'ADMIN') {
        orders$ = this.orderService.getAllOrders().pipe(
          catchError(() => of([]))
        );
      } else if (role === 'CUSTOMER') {
        orders$ = this.orderService.getCustomerOrders(userId).pipe(
          catchError(() => of([]))
        );
      } else {
        this.orders.set([]);
        return;
      }

      const subscription = orders$.subscribe(data => {
        this.orders.set(data);
        console.log("comenzi: ", data);
      });

      return () => subscription.unsubscribe();
    });
  }

  currentPage = signal(1);
  pageSize = 4;

  sortedOrders = computed(() =>
    [...this.orders()].sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
  );

  visibleOrders = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.sortedOrders().slice(start, end);
  });

  totalPages = computed(() => {
    return Math.ceil(this.orders().length / this.pageSize);
  });

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.set(this.currentPage() + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.set(this.currentPage() - 1);
    }
  }

}
