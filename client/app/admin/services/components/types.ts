export interface Service {
  _id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  isActive: boolean;
}

export interface ServiceFormData {
  name: string;
  description: string;
  price: number;
  duration: number;
}