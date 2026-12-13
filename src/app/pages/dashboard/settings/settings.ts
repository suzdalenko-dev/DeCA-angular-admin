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
    companyName: window.localStorage.getItem('userCompanyName') || '',
    country:     window.localStorage.getItem('userCountry') || '',
    taxId:       window.localStorage.getItem('userTaxId') || '',
    address:     window.localStorage.getItem('userAddress') || '',
    email:       window.localStorage.getItem('userEmail') || '',
    id:          window.localStorage.getItem('userId') || 0
  };

   async saveDateCompany(): Promise<void>{
    if(this.company.companyName.trim().length > 3 && this.company.country.trim().length > 3 && this.company.taxId.trim().length > 3 && this.company.address.trim().length > 3){
      const jwt = window.localStorage.getItem('jwt');
      if (!jwt) {
        this.error_state.set('error');
        this.company_data_info.set('Sesión no válida. Inicie sesión nuevamente.');
        return;
      }

      try {
        this.error_state.set('in_process');
        this.company_data_info.set('Guardando..');
        const response = await fetch(`${Environment.apiUrl}save_data_company`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${jwt}`},
          body: JSON.stringify(this.company)
        });

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        const result = await response.json();
        
        this.error_state.set('saved');
        this.company_data_info.set('Datos de empresa guardados correctamente');

        this.company.companyName = result.user.companyName;
        this.company.country     = result.user.country;
        this.company.taxId       = result.user.taxId;
        this.company.address     = result.user.address;

        window.localStorage.setItem('userCompanyName', result.user.companyName);
        window.localStorage.setItem('userCountry', result.user.country);
        window.localStorage.setItem('userTaxId', result.user.taxId);
        window.localStorage.setItem('userAddress', result.user.address);
        

      } catch (error) {
        this.error_state.set('error');
        this.company_data_info.set('No se pudieron guardar los datos');
      }

    } else {
      this.error_state.set('error');
      this.company_data_info.set('Rellene los datos del formulario');
    }

    setTimeout(() => { this.error_state.set(''); }, 22000);
  
  }
}
