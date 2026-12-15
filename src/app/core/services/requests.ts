import { Injectable, inject } from '@angular/core';
import { Environment } from './environment';

@Injectable({ providedIn: 'root' })

export class Request {
    private async getRequest<T>(url: string, data?: Record<string, any>): Promise<T> {
        const jwt    = window.localStorage.getItem('jwt');
        const params = data ? new URLSearchParams(data).toString() : '';
        const response = await fetch(`${Environment.apiUrl}${url}${params ? '?' + params : ''}`, {
            method: 'GET',
            headers: {'Authorization': `Bearer ${jwt}`}
        });
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return await response.json() as T;
    }

    async suzdalGet<T>(url: string, data?: Record<string, any>): Promise<T> {
        return await this.getRequest<T>(url, data);
    }


    private async postRequest<T>(url: string, data?: Record<string, any>): Promise<T> {
        const jwt    = window.localStorage.getItem('jwt');
        const response = await fetch(`${Environment.apiUrl}${url}`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${jwt}`},
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return await response.json() as T;
    }

    async suzdalPost<T>(url: string, data?: Record<string, any>): Promise<T> {
        return await this.postRequest<T>(url, data);
    }
}

/*
400	Bad Request	Petición incorrecta.
401	Unauthorized	No autenticado (JWT inválido, ausente, etc.).
403	Forbidden	Autenticado, pero sin permiso.
404	Not Found	Recurso o ruta no encontrada.
405	Method Not Allowed	Método HTTP no permitido (GET, POST, etc.).
408	Request Timeout	Tiempo de espera agotado.
409	Conflict	Conflicto con el estado actual del recurso.
415	Unsupported Media Type	Formato de contenido no admitido.
422	Unprocessable Content	Contenido válido sintácticamente, pero con errores de procesamiento.
429	Too Many Requests	Demasiadas peticiones.
*/