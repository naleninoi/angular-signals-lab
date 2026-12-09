import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NotificationPanel } from './notification-panel/notification-panel';
import { LegacyOrderMonitor } from './legacy-order-monitor/legacy-order-monitor';

@Component({
    selector: 'app-lesson-04',
    imports: [RouterLink, NotificationPanel, LegacyOrderMonitor],
    templateUrl: './lesson-04.html',
    styleUrl: './lesson-04.scss'
})
export class Lesson04 {}
