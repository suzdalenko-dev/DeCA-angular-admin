import { Injectable, inject, signal } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Injectable({ providedIn: 'root' })

export class PageTitle {

    private router = inject(Router);
    private activatedRoute = inject(ActivatedRoute);
    title = signal('DECA');

    constructor() {
        this.updateTitle();
        this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(() => this.updateTitle());

    }

    private updateTitle(): void {

        let route = this.activatedRoute;

        while (route.firstChild) {
            route = route.firstChild;
        }

        const title = route.snapshot.data['title'] || 'DECA';

        this.title.set(title);
        document.title = title;

    }

}