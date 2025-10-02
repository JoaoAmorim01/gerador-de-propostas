export interface Purpose {
  id: number;
  name: string;
  default_price: number;
}

export interface Service {
  id: number;
  name: string;
  purposes: Purpose[];
}

export interface ServiceRow extends Omit<Purpose, "id" | "name"> {
  [key: string]: any;
}