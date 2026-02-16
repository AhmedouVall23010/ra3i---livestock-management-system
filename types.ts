
export type AnimalType = 'BOVIN' | 'OVIN' | 'CAPRIN' | 'CAMELIN';
export type AnimalStatus = 'ACTIVE' | 'SOLD' | 'DECEASED' | 'DONATED' | 'ZAKAT';
export type Gender = 'MALE' | 'FEMALE';

export interface Animal {
  id: string;
  nfcId: string;
  type: AnimalType;
  gender: Gender;
  birthDate: string;
  motherId?: string;
  status: AnimalStatus;
  estimatedValue: number;
  lastScan: string;
  healthScore: number;
  location: string;
}

export interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  amount: number;
  date: string;
  description: string;
}

export interface Alert {
  id: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
  date: string;
  type: 'HEALTH' | 'REPRO' | 'FINANCE' | 'ZAKAT';
}

export interface ZakatInfo {
  eligibleCount: number;
  hawlStartDate: string;
  nextDueDate: string;
  amountToGive: number;
  estimatedMruValue: number;
}
