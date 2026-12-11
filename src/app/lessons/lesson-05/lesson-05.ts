import { Component, signal } from '@angular/core';
import { QuantityEditor } from './quantity-editor/quantity-editor';
import { LegacyOrders } from './legacy-orders/legacy-orders';

@Component({
    selector: 'app-lesson-05',
    imports: [QuantityEditor, LegacyOrders],
    templateUrl: './lesson-05.html',
    styleUrl: './lesson-05.scss'
})
export class Lesson05 {
    readonly quantity = signal(2);
    readonly maxQuantity = signal(5);
    readonly message = signal('Подтверждения пока нет');
}
