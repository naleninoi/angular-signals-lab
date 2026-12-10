import { Component, computed, DestroyRef, inject, signal } from '@angular/core';

@Component({
    selector: 'app-notification-panel',
    templateUrl: './notification-panel.html',
    styleUrl: './notification-panel.scss'
})
export class NotificationPanel {
    private readonly destroyRef = inject(DestroyRef);
    private timer: ReturnType<typeof setTimeout> | null = null;

    public readonly unread = signal(0);
    public readonly pending = signal(false);
    public readonly showDetails = signal(true);

    public readonly status = computed(() => {
        if (this.pending()) {
            return 'Ожидание уведомления';
        }

        return this.unread() > 0 ? 'Есть непрочитанные' : 'Нет уведомлений';
    });

    constructor() {
        this.destroyRef.onDestroy(() => {
            if (this.timer !== null) {
                clearTimeout(this.timer);
            }
        });
    }

    public addNow(): void {
        this.unread.update(value => value + 1);
    }

    public addLater(): void {
        if (this.pending()) {
            return;
        }
        this.pending.set(true);
        this.timer = setTimeout(() => {
            this.addNow();
            this.pending.set(false);
            this.timer = null;
        }, 1500);
    }

    public markAllRead(): void {
        this.unread.set(0);
    }

    public toggleDetails(): void {
        this.showDetails.update(value => !value);
    }
}
