
import { Injectable, inject, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Injectable({ providedIn: 'root' })

export class PageTitle {

    private router = inject(Router);
    title          = signal('DECA Crear PDFS DECA con QR');

    constructor() {
        this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => this.updateTitle());
        this.updateTitle()
    }

    private updateTitle(): void {
  
        let route = this.router.routerState.root;
        while (route.firstChild) {
            route = route.firstChild;
        }
        const title = route.snapshot.data['title'] || 'DECA';
        this.title.set(title);
        document.title = title;
    }

}
