import { Component, DestroyRef, inject } from '@angular/core';

@Component({
    selector: 'app-notification-panel',
    templateUrl: './notification-panel.html',
    styleUrl: './notification-panel.scss'
})
export class NotificationPanel {
    private readonly destroyRef = inject(DestroyRef);
    private timer: ReturnType<typeof setTimeout> | null = null;

    // TODO: преобразовать состояние в signals.
    public unread = 0;
    public pending = false;
    public showDetails = true;

    // TODO: заменить getter на computed.
    public get status(): string {
        if (this.pending) {
            return 'Ожидание уведомления';
        }

        return this.unread > 0 ? 'Есть непрочитанные' : 'Нет уведомлений';
    }

    constructor() {
        this.destroyRef.onDestroy(() => {
            if (this.timer !== null) {
                clearTimeout(this.timer);
            }
        });
    }

    public addNow(): void {
        // TODO: реализовать добавление уведомления.
    }

    public addLater(): void {
        // TODO: не запускать повторный таймер, пока pending === true.
        // TODO: установить pending и запланировать добавление через 1500 мс.
        // Присвоить идентификатор таймера полю timer, а после callback — null.
    }

    public markAllRead(): void {
        // TODO: сбросить число непрочитанных.
    }

    public toggleDetails(): void {
        // TODO: переключить видимость подробностей.
    }
}
