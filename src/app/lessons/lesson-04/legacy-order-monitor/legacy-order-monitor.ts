import { Component, computed, DestroyRef, inject, signal } from '@angular/core';

interface Order {
    id: number;
    customer: string;
    amount: number;
    completed: boolean;
}

@Component({
    selector: 'app-legacy-order-monitor',
    templateUrl: './legacy-order-monitor.html',
    styleUrl: './legacy-order-monitor.scss'
})
export class LegacyOrderMonitor {
    private readonly destroyRef = inject(DestroyRef);
    private timer: ReturnType<typeof setTimeout> | null = null;
    private nextId = 4;

    public readonly orders = signal<Order[]>([
        { id: 1, customer: 'Анна', amount: 1200, completed: true },
        { id: 2, customer: 'Иван', amount: 850, completed: false },
        { id: 3, customer: 'Мария', amount: 2100, completed: false }
    ]);

    public readonly loading = signal(false);
    public readonly onlyPending = signal(false);

    public readonly pendingOrders = computed(() => this.orders().filter(order => !order.completed));
    public readonly visibleOrders = computed(() => (this.onlyPending() ? this.pendingOrders() : this.orders()));
    public readonly totalAmount = computed(() => this.orders().reduce((sum, order) => sum + order.amount, 0));

    constructor() {
        this.destroyRef.onDestroy(() => {
            if (this.timer !== null) {
                clearTimeout(this.timer);
            }
        });
    }

    public toggleFilter(): void {
        this.onlyPending.update(value => !value);
    }

    public toggleCompleted(order: Order): void {
        this.orders.update(orders =>
            orders.map(o => {
                if (o.id !== order.id) {
                    return o;
                }

                return { ...o, completed: !o.completed };
            })
        );
    }

    public requestOrder(): void {
        if (this.loading()) {
            return;
        }

        this.loading.set(true);
        this.timer = setTimeout(() => {
            const id = this.nextId++;
            const newOrder = {
                id,
                customer: `Клиент ${id}`,
                amount: 500 + id * 100,
                completed: false
            };
            this.orders.update(orders => [...orders, newOrder]);
            this.loading.set(false);
            this.timer = null;
        }, 1500);
    }
}
