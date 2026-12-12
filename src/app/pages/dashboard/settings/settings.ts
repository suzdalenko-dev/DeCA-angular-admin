import { Component, signal  } from '@angular/core';
import { FormsModule } from '@angular/forms';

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
    companyName: '',
    country: '',
    taxId: '',
    address: ''
  };

  saveDateCompany(): void{
    if(this.company.companyName.length > 5 && this.company.country.length > 3 && this.company.taxId.length > 5 && this.company.address.length > 11){

      this.error_state.set('saved');
      this.company_data_info.set('Guardado');

    } else {
      this.error_state.set('error');
      this.company_data_info.set('Rellene los datos del formulario');
    }

    setTimeout(() => { this.error_state.set(''); }, 22000);
    
    console.log(this.company);

  }
}
