import { Component, signal  } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-settings',
  styleUrl: './settings.css',
  templateUrl: './settings.html',
})

export class Settings {
  
  company_data_error = signal('');

  company = {
    companyName: '',
    country: '',
    taxId: '',
    address: ''
  };

  saveDateCompany(): void{
    if(this.company.companyName.length > 5 && this.company.country.length > 5 && this.company.taxId.length > 5 && this.company.address.length > 11){

      this.company_data_error.set('');
    } else {
      this.company_data_error.set('Rellene los datos del formulario');
    }

    console.log(this.company);

    
  }
}
