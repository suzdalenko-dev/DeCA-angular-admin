
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Request } from '../../../core/services/requests';
import { ITruck, IDecaOperation } from '../../../core/services/interfaces';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-create-new-pdf-deca',
  styleUrl: './create-new-pdf-deca.css',
  templateUrl: './create-new-pdf-deca.html',
})

export class CreateNewPdfDeca implements OnInit {

  constructor(private request: Request, private router: Router) { }

  trucks               = signal<ITruck[]>([]);
  create_document_deca = signal('Crear documento DECA');
  currect_work         = false;

  deca = {
    createdAt: this.getToday(),
    transportDate: this.getToday(),

    carrier: {
      name: window.localStorage.getItem('userCompanyName') || '',
      taxId: window.localStorage.getItem('userTaxId') || '',
      country: window.localStorage.getItem('userCountry') || '',
      address: window.localStorage.getItem('userAddress') || ''
    },

    shipper: {
      name: '',
      taxId: '',
      country: 'España',
      address: ''
    },

    truckId: null as number | null,

    deliveries: [this.newOperation()] as IDecaOperation[],
    pickups: [this.newOperation()] as IDecaOperation[],

    observations: ''
  };


  // FECHA LOCAL EN FORMATO YYYY-MM-DD
  private getToday(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }


  // NUEVA LÍNEA DE OPERACIÓN
  private newOperation(): IDecaOperation {
    return {
      country: 'España',
      address: '',
      weightKg: null,
      material: ''
    };
  }


  // CARGAR DATOS DE EMPRESA Y VEHÍCULOS
  async loadData(): Promise<void> {

    try {

      const response = await this.request.suzdalGet<any>('get_company_data');

      if (response?.user) {
        const user = response.user;

        this.deca.carrier.name    = user.companyName || '';
        this.deca.carrier.taxId   = user.taxId || '';
        this.deca.carrier.country = user.country || '';
        this.deca.carrier.address = user.address || '';

        window.localStorage.setItem('userCompanyName', this.deca.carrier.name);
        window.localStorage.setItem('userTaxId', this.deca.carrier.taxId);
        window.localStorage.setItem('userCountry', this.deca.carrier.country);
        window.localStorage.setItem('userAddress', this.deca.carrier.address);

        const truckArray: ITruck[] = (user.trucks ?? []).map((truck: any) => 
          ({id: truck.id,
            truck: truck.truckCode ?? '',
            trailer: truck.trailerCode ?? ''
          })
        );

        this.trucks.set(truckArray);
      }

    } catch (error) {
      console.error('Error cargando datos del DECA:', error);
    }
  }


  // INICIALIZACIÓN DEL COMPONENTE
  ngOnInit(): void {
    this.loadData();
  }


  // AÑADIR REPARTO
  addDelivery(): void {
    this.deca.deliveries.push(this.newOperation());
  }


  // ELIMINAR REPARTO
  deleteDelivery(index: number): void {
    this.deca.deliveries.splice(index, 1);
  }


  // AÑADIR RECOGIDA
  addPickup(): void {
    this.deca.pickups.push(this.newOperation());
  }


  // ELIMINAR RECOGIDA
  deletePickup(index: number): void {
    this.deca.pickups.splice(index, 1);
  }


  // CREAR DOCUMENTO DECA
  async createDeca(): Promise<void> {
    if (!this.deca.transportDate) {
      alert('Indica la fecha del transporte.');
      return;
    }

    if(this.deca.createdAt > this.deca.transportDate){
      alert('La fecha de transporte debe ser igual o posterior a la fecha de creación del DECA');
      return;
    }

    if (!this.deca.carrier.name || !this.deca.carrier.taxId) {
      alert('Completa los datos de la empresa transportista.');
      return;
    }

    if (this.deca.truckId == null) {
      alert('Selecciona el camión.');
      return;
    }

    if (
      !this.deca.shipper.name.trim() ||
      !this.deca.shipper.taxId.trim() ||
      !this.deca.shipper.address.trim()
    ) {
      alert('Completa los datos del cargador contractual.');
      return;
    }

    if (this.deca.pickups.length === 0 && this.deca.deliveries.length === 0) {
      alert('Debe existir al menos una recogida o un reparto.');
      return;
    }

    const invalidPickup = this.deca.pickups.some(line =>
      !line.country.trim() ||
      !line.address.trim() ||
      !line.material.trim() ||
      line.weightKg == null ||
      line.weightKg <= 0
    );

    const invalidDelivery = this.deca.deliveries.some(line =>
      !line.country.trim() ||
      !line.address.trim() ||
      !line.material.trim() ||
      line.weightKg == null ||
      line.weightKg <= 0
    );

    if (invalidPickup || invalidDelivery) {
      alert('Revisa las recogidas y los repartos. Hay campos obligatorios sin completar.');
      return;
    }


    if(this.currect_work){
      return;
    }
    this.currect_work = true;
    this.create_document_deca.set('Creando..');
    try {
      const r = await this.request.suzdalPost<any>('save_new_deca', this.deca);
      if(r && r.deca && Number(r.deca.userId) > 0 && Number(r.deca.decaNum) > 0 && Number(r.deca.id) > 0 && r.deca.decaUrl){
       this.create_document_deca.set('Creado');
       setTimeout(() => {
        this.router.navigate(['/dashboard/deca-detalle', r.deca.userId, r.deca.decaNum, r.deca.id]);
       }, 2000);
      } else {
        this.currect_work = false;
        this.create_document_deca.set('Error desconocido');
        alert('Error desconocido. \n Inténtelo otra vez, por favor.');
      }
    } catch (e: unknown) {
      this.currect_work = false;
      this.create_document_deca.set('Error');
      alert(e instanceof Error ? e.message : String(e));
      this.create_document_deca.set('Crear documento DECA');
    }
      setTimeout(() => {
      this.create_document_deca.set('Crear documento DECA');
    }, 22000);
  }

}

/*^
deca
: 
carrier
: 
"{\"name\":\"Suzdalenko S.L.\",\"taxid\":\"3333333333333333\",\"country\":null,\"address\":\"Barrio el traguezo 66 66\"}"
createdAt
: 
"2026-12-22"
decaNum
: 
11
decaUrl
: 
"storage/5/2026/20261222_5_21_11_109.pdf"
deliveries
: 
"[{\"country\":\"Espa\\u00F1a\",\"address\":\"\",\"weightkg\":null,\"material\":\"\"}]"
id
: 
109
observations
: 
""
pickups
: 
"[{\"country\":\"Espa\\u00F1a\",\"address\":\"\",\"weightkg\":null,\"material\":\"\"}]"
shipper
: 
"{\"name\":\"\",\"taxid\":\"\",\"country\":\"Espa\\u00F1a\",\"address\":\"\"}"
transportDate
: 
"2026-12-22"
truckData
: 
"{\"id\":21,\"truck\":\"22222222\",\"trailer\":\"3333333333\"}"
truckId
: 
21
userId
: 
5
*/