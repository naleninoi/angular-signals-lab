import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';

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
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly destroyRef = inject(DestroyRef);
    private timer: ReturnType<typeof setTimeout> | null = null;
    private nextId = 4;

    public orders: Order[] = [
        { id: 1, customer: 'Анна', amount: 1200, completed: true },
        { id: 2, customer: 'Иван', amount: 850, completed: false },
        { id: 3, customer: 'Мария', amount: 2100, completed: false }
    ];
    public loading = false;
    public onlyPending = false;

    constructor() {
        this.destroyRef.onDestroy(() => {
            if (this.timer !== null) {
                clearTimeout(this.timer);
            }
        });
    }

    public get visibleOrders(): Order[] {
        return this.onlyPending ? this.orders.filter(order => !order.completed) : this.orders;
    }

    public get pendingCount(): number {
        return this.orders.filter(order => !order.completed).length;
    }

    public get totalAmount(): number {
        return this.orders.reduce((sum, order) => sum + order.amount, 0);
    }

    public toggleFilter(): void {
        this.onlyPending = !this.onlyPending;
    }

    public toggleCompleted(order: Order): void {
        order.completed = !order.completed;
    }

    public requestOrder(): void {
        if (this.loading) {
            return;
        }

        this.loading = true;
        this.timer = setTimeout(() => {
            const id = this.nextId++;
            this.orders.push({
                id,
                customer: `Клиент ${id}`,
                amount: 500 + id * 100,
                completed: false
            });
            this.loading = false;
            this.timer = null;
            this.cdr.markForCheck();
        }, 1500);
    }
}
