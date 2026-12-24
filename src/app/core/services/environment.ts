import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })

export class Environment {
  public static apiUrl = window.location.origin.includes('localhost') ? 'http://localhost:5006/api/'   : 'https://deca.runasp.net/api/';
  public static locate = window.location.origin.includes('localhost') ? 'http://localhost:4200/verify' : 'https://doc-deca.web.app/verify';
  public static host   = window.location.origin.includes('localhost') ? 'http://localhost:5006/'       : 'https://doc-deca.web.app/';
}