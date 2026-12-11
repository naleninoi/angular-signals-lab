import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { Order } from './order';

@Component({
    selector: 'app-legacy-order-card',
    templateUrl: './legacy-order-card.html',
    styleUrl: './legacy-order-card.scss'
})
export class LegacyOrderCard implements OnChanges {
    @Input({ required: true }) order!: Order;
    @Output() completeRequested = new EventEmitter<number>();
    total = 0;

    ngOnChanges(): void {
        this.total = this.order.price * this.order.quantity;
    }

    complete(): void {
        this.completeRequested.emit(this.order.id);
    }
}
