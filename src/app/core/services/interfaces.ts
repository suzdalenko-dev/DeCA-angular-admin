export interface ITruck {
    id: number | null;
    truck: string;
    trailer: string;
}

export interface IDecaOperation {
  country: string;
  address: string;
  weightKg: number | null;
  material: string;
}

export interface IDecaDetail {
  id: number;
  decaNum: number;
  userId: number;
  createdAt: string;
  transportDate: string;
  decaUrl: string;
  truckId: number;
  carrier: string;
  shipper: string;
  truckData: string;
  deliveries: string;
  pickups: string;
  observations: string;
}