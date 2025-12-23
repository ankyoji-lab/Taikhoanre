
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  duration: string;
  category: string;
  icon: string;
  features: string[];
}

export interface CustomerInfo {
  fullName: string;
  zaloPhone: string;
  email: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppStep {
  SHOPPING = 'SHOPPING',
  DETAILS = 'DETAILS',
  PAYMENT = 'PAYMENT',
  SUCCESS = 'SUCCESS',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD'
}

export interface BankConfig {
  accountName: string;
  accountNumber: string;
  bankName: string;
  bankCode: string;
  zaloLink: string;
}

export type ViewMode = 'grid' | 'list';
