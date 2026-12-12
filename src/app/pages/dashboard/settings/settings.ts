import { Component, signal  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Environment } from '../../../core/services/environment';

@Component({
  imports: [FormsModule],
  selector: 'app-settings',
  styleUrl: './settings.css',
  templateUrl: './settings.html',
})

export class Settings {
  
  error_state       = signal('')
  company_data_info = signal('');

  company = {
    companyName: window.localStorage.getItem('userCompanyName') || '11111111111111111111',
    country:     window.localStorage.getItem('userCountry') || '222222222222222222',
    taxId:       window.localStorage.getItem('userTaxId') || '3333333333333333',
    address:     window.localStorage.getItem('userAddress') || '4444444444444444',
    email:       window.localStorage.getItem('userEmail') || '',
    id:          window.localStorage.getItem('userId') || 0
  };

   async saveDateCompany(): Promise<void>{
    if(this.company.companyName.length > 5 && this.company.country.length > 3 && this.company.taxId.length > 5 && this.company.address.length > 11){
      // aqui quiero envian datos a backend, con el beaber header token que ya tengo en localstorage
      // la respuesta es el objeto user, vamos a añadir estos campos de empresa a clase User

      const jwt = window.localStorage.getItem('jwt');
      if (!jwt) {
        this.error_state.set('error');
        this.company_data_info.set('Sesión no válida. Inicie sesión nuevamente.');
        return;
      }

      try {
        const response = await fetch(`${Environment.apiUrl}save_data_company`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${jwt}`},
          body: JSON.stringify(this.company)
        });

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        const user = await response.json();
        console.log('Usuario actualizado:', user);
        this.error_state.set('saved');
        this.company_data_info.set('Datos de empresa guardados correctamente');

      } catch (error) {
        this.error_state.set('error');
        this.company_data_info.set('No se pudieron guardar los datos');
      }

    } else {
      this.error_state.set('error');
      this.company_data_info.set('Rellene los datos del formulario');
    }

    setTimeout(() => { this.error_state.set(''); }, 22000);
    
    console.log(this.company);

  }
}
