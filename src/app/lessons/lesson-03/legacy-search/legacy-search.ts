import { Component, effect, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-legacy-search',
    imports: [FormsModule],
    templateUrl: './legacy-search.html',
    styleUrl: './legacy-search.scss'
})
export class LegacySearch {
    public readonly results = signal<string[]>([]);
    public readonly query = signal('');
    public readonly loading = signal(false);
    public readonly debugMode = signal(false);

    private readonly products = ['Angular', 'React', 'Vue', 'Svelte', 'TypeScript', 'JavaScript'];

    constructor() {
        effect((onCleanup) => {
            const query = this.query();
            this.loading.set(true);

            const searchTimeout = setTimeout(() => {
                const normalizedQuery = query.trim().toLowerCase();
                const searchResult = this.products.filter(product => product.toLowerCase().includes(normalizedQuery));
                this.results.set(searchResult);
                this.loading.set(false);

                const isDebug = untracked(() => this.debugMode());
                if (isDebug) {
                    console.log('Search:', this.query());
                }
            }, 500);

            onCleanup(() => {
                clearTimeout(searchTimeout);
            });
        });
    }

    onQueryChange(value: string): void {
        this.query.set(value);
    }

    onDebugChange(value: boolean): void {
        this.debugMode.set(value);
    }

}
