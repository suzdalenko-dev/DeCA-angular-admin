import { Component, OnInit, signal } from '@angular/core';
import { Environment } from '../../../core/services/environment';

@Component({
  imports: [],
  selector: 'app-verify',
  styleUrl: './verify.css',
  templateUrl: './verify.html',
})

export class Verify implements OnInit {
  token      = signal('');
  message    = signal('Procesando acceso..');
  estado     = signal('Iniciando')
  user_id    = window.localStorage.getItem('userId') || 0;
  user_email = signal(window.localStorage.getItem('userEmail') || '');
  
  ngOnInit(): void {
    const fragment = window.location.hash.substring(1);
    const params   = new URLSearchParams(fragment);
    const token    = params.get('token') || '';
    this.token.set(token);

    if (!token) {
      this.estado.set('error');
      this.message.set('No se ha recibido ningún token.');
      return;
    }

    this.message.set('Validando token de acceso...');

    fetch(`${Environment.apiUrl}put_token_get_jwt`,  {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: this.user_email().trim(), userId: this.user_id, token: token})
      })
      .then(async response => {
        if (!response.ok) { throw new Error(`Error HTTP ${response.status}`); }
        return await response.json();
      }).then((r: any) => {
        let errorMessage = '';
        if(r && r.user && r.user.message){
          errorMessage = r.user.message;
        }
        if (r?.user?.id > 0 && r.user.email && r.user.jwt) {
          this.estado.set('correcto');
          this.message.set('Sesión iniciada correctamente');

          window.localStorage.setItem('userId', r.user.id);
          window.localStorage.setItem('userEmail', r.user.email);
          window.localStorage.setItem('jwt', r.user.jwt);
          setTimeout(() => { window.location.href = '/dashboard'; }, 3000);
        } else {
          
          
          this.estado.set('error');
          this.message.set(`El servidor no ha devuelto los datos de sesión esperados. ${errorMessage}`);
        }
      }).catch(error => {
        this.estado.set('error');
        this.message.set(`Error al verificar el acceso: ${error.message}`);
      });
  }


}
