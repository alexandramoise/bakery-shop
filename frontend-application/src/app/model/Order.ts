import {OrderItem} from './OrderItem';

export interface Order {
    id: number,
    userId: number,
    userName: string,
    orderDate: Date,
    totalPrice: number
    items: OrderItem[]
}
