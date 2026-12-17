
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Environment } from '../../../core/services/environment';
import { Request } from '../../../core/services/requests';
import { ITruck } from '../../../core/services/interfaces';

interface IDecaOperation {
    country: string;
    address: string;
    packages: number | null;
    weightKg: number | null;
    material: string;
}

@Component({
    imports: [FormsModule],
    selector: 'app-create-new-pdf-deca',
    styleUrl: './create-new-pdf-deca.css',
    templateUrl: './create-new-pdf-deca.html',
})

export class CreateNewPdfDeca implements OnInit {

    constructor(private request: Request) {}

    trucks = signal<ITruck[]>([]);

    deca = {
        createdAt: this.getToday(),
        transportDate: this.getToday(),

        carrier: {
            name: window.localStorage.getItem('userCompanyName') || '',
            taxId: window.localStorage.getItem('userTaxId') || '',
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
            packages: null,
            weightKg: null,
            material: ''
        };
    }


    // CARGAR DATOS DE EMPRESA Y VEHÍCULOS
    async loadData(): Promise<void> {

        try {

            const response = await this.request.suzdalGet<any>(
                'get_company_data'
            );

            if (response?.user) {

                const user = response.user;

                this.deca.carrier.name = user.companyName || '';
                this.deca.carrier.taxId = user.taxId || '';
                this.deca.carrier.address = user.address || '';

                window.localStorage.setItem(
                    'userCompanyName',
                    this.deca.carrier.name
                );

                window.localStorage.setItem(
                    'userTaxId',
                    this.deca.carrier.taxId
                );

                window.localStorage.setItem(
                    'userAddress',
                    this.deca.carrier.address
                );

                const truckArray: ITruck[] = (user.trucks ?? []).map(
                    (truck: any) => ({
                        id: truck.id,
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
    createDeca(): void {

        if (!this.deca.transportDate) {
            alert('Indica la fecha del transporte.');
            return;
        }

        if (!this.deca.carrier.name || !this.deca.carrier.taxId) {
            alert('Completa los datos de la empresa transportista.');
            return;
        }

        if (this.deca.truckId === null) {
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

        if (this.deca.pickups.length === 0 || this.deca.deliveries.length === 0) {
            alert('Debe existir al menos una recogida y un reparto.');
            return;
        }

        const invalidPickup = this.deca.pickups.some(line =>
            !line.country.trim() ||
            !line.address.trim() ||
            !line.material.trim() ||
            line.weightKg === null ||
            line.weightKg <= 0
        );

        const invalidDelivery = this.deca.deliveries.some(line =>
            !line.country.trim() ||
            !line.address.trim() ||
            !line.material.trim() ||
            line.weightKg === null ||
            line.weightKg <= 0
        );

        if (invalidPickup || invalidDelivery) {
            alert('Revisa las recogidas y los repartos. Hay campos obligatorios sin completar.');
            return;
        }

        console.log('Datos del DECA:', this.deca);

        alert('Formulario validado. La operación de guardar y generar el PDF todavía está pendiente de implementar.');
    }

}
