
export interface FormData {
  name: string;
  contactNumber: string;
  email: string;
  address: string;
  service: string;
  electricBill?: string;
  creditScore?: string;
}

export enum ServiceType {
  SOLAR = 'Solar Panel Installation',
  HVAC = 'HVAC Systems',
  ROOFING = 'Roof Replacement',
  WINDOWS = 'Windows'
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}
