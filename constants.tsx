import { Animal, Transaction, Alert } from './types';

export const MOCK_ANIMALS: Animal[] = [
  { id: '1', nfcId: 'NFC-8821', type: 'BOVIN', gender: 'FEMALE', birthDate: '2022-05-15', status: 'ACTIVE', estimatedValue: 18000, lastScan: '2024-05-10', healthScore: 92, location: 'Trarza' },
  { id: '2', nfcId: 'NFC-1022', type: 'CAMELIN', gender: 'MALE', birthDate: '2020-01-10', status: 'ACTIVE', estimatedValue: 35000, lastScan: '2024-05-08', healthScore: 85, location: 'Adrar' },
  { id: '3', nfcId: 'NFC-3392', type: 'OVIN', gender: 'FEMALE', birthDate: '2023-08-20', status: 'ACTIVE', estimatedValue: 5000, lastScan: '2024-05-12', healthScore: 98, location: 'Brakna' },
  { id: '4', nfcId: 'NFC-4451', type: 'CAPRIN', gender: 'FEMALE', birthDate: '2023-11-05', status: 'ACTIVE', estimatedValue: 5000, lastScan: '2024-04-30', healthScore: 70, location: 'Hodh Ech Chargui' },
  { id: '5', nfcId: 'NFC-5567', type: 'BOVIN', gender: 'FEMALE', birthDate: '2021-03-22', status: 'SOLD', estimatedValue: 17500, lastScan: '2024-02-15', healthScore: 90, location: 'Assaba' },
  { id: '6', nfcId: 'NFC-9912', type: 'CAMELIN', gender: 'FEMALE', birthDate: '2019-06-30', status: 'ACTIVE', estimatedValue: 38000, lastScan: '2024-05-14', healthScore: 95, location: 'Adrar' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', type: 'EXPENSE', category: 'غذائية', amount: 15000, date: '2024-05-01', description: 'شراء أعلاف مركزة' },
  { id: 't2', type: 'INCOME', category: 'بيع', amount: 36000, date: '2024-05-05', description: 'بيع 2 من البقر' },
  { id: 't3', type: 'EXPENSE', category: 'أدوية', amount: 3500, date: '2024-05-07', description: 'تلقيح دوري' },
  { id: 't4', type: 'EXPENSE', category: 'رواتب', amount: 12000, date: '2024-05-10', description: 'رواتب الرعاة' },
];

export const MOCK_ALERTS: Alert[] = [
  { id: 'a1', severity: 'HIGH', title: 'انخفاض مشبوه في النشاط', description: 'البقرة NFC-8821 لم يتم مسحها منذ 3 أيام.', date: '2024-05-13', type: 'HEALTH' },
  { id: 'a2', severity: 'MEDIUM', title: 'اقتراب موعد الزكاة', description: 'باقي 15 يوماً على اكتمال الحول.', date: '2024-05-13', type: 'ZAKAT' },
  { id: 'a3', severity: 'LOW', title: 'فحص دوري مطلوب', description: 'موعد تلقيح قطيع الضأن في الأسبوع القادم.', date: '2024-05-12', type: 'HEALTH' },
];