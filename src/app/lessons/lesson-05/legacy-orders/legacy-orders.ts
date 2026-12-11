import { Component } from '@angular/core';
import { LegacyOrderCard } from './legacy-order-card';
import { Order } from './order';

@Component({
    selector: 'app-legacy-orders',
    imports: [LegacyOrderCard],
    templateUrl: './legacy-orders.html',
    styleUrl: './legacy-orders.scss'
})
export class LegacyOrders {
    orders: Order[] = [
        { id: 101, title: 'Клавиатура', price: 4500, quantity: 1, completed: false },
        { id: 102, title: 'Монитор', price: 19000, quantity: 2, completed: false },
        { id: 103, title: 'Кабель USB-C', price: 900, quantity: 3, completed: true }
    ];

    get completedCount(): number {
        return this.orders.filter((order) => order.completed).length;
    }

    completeOrder(id: number): void {
        this.orders = this.orders.map((order) =>
            order.id === id ? { ...order, completed: true } : order
        );
    }

    increaseFirstQuantity(): void {
        this.orders = this.orders.map((order, index) =>
            index === 0 ? { ...order, quantity: order.quantity + 1 } : order
        );
    }
}
