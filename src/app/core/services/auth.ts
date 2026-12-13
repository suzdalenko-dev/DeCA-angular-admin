import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Environment } from './environment';

@Injectable({ providedIn: 'root' })

export class Request {
    private http = inject(HttpClient);
}
