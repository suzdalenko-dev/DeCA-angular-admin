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

interface IDecaDetail {
  id: number;
  decaNum: number;
  createdAt: string;
  transportDate: string;
  decaUrl: string;
}