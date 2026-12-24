import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Environment } from '../../../core/services/environment';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  
  email: string = localStorage.getItem('userEmail') || '';
  leyendaInit   = signal('Crear mis PDFs DECA Gratis');
  login_message = signal('Introduce tu correo electrónico para continuar.');

  clickContinue(): void {
    if(this.email.trim() && this.email.includes('@') && this.email.includes('.')) {
      this.leyendaInit.set('Comunicando..');
      fetch(`${Environment.apiUrl}login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: this.email.trim(), locate: Environment.locate})
      }).then((r: any) => r.json()).then((r: any) => {
        if (r && r.user && r.user.id > 0 && r.user.email) {
            console.log(r.user)
            this.leyendaInit.set('Enlace enviado');
            console.log(this.leyendaInit);
            window.localStorage.setItem('userId', r.user.id);
            window.localStorage.setItem('userEmail', r.user.email);
            this.login_message.set('Correo enviado a: <b>' + r.user.email+'</b>. <br> Por favor, revise su bandeja de entrada y siga las instrucciones para completar el inicio de sesión.');
        } else {
            this.leyendaInit.set('Error');
            this.login_message.set('Error en el inicio de sesión: Respuesta inesperada del servidor.');
        }
      }).catch(e => {
        this.leyendaInit.set('Error');
        this.login_message.set('Error: ' + e);
      });
    } else {
     this.login_message.set('Por favor, ingrese un correo electrónico válido.');
     this.leyendaInit.set('Correo incorrecto');
    }

    setTimeout(() => {
      this.leyendaInit.set('Crear mis PDFs DECA Gratis');
      this.login_message.set('Introduce tu correo electrónico para continuar.');
    }, 22000);

  }
}
