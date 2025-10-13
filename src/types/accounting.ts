// Tipos para el sistema de contabilidad de la Comparsa 

export type TransactionType = 'income' | 'expense';

export type TransactionCategory = 
  // Ingresos
  | 'membership_fees'    // Cuotas de socios
  | 'donations'          // Donaciones
  | 'performances'       // Actuaciones/Presentaciones
  | 'ticket_sales'       // Venta de entradas
  | 'merchandise'        // Venta de merchandising
  | 'subsidies'          // Subsidios gubernamentales
  | 'other_income'       // Otros ingresos
  
  // Gastos
  | 'costumes'           // Vestuario
  | 'instruments'        // Instrumentos musicales
  | 'transport'          // Transporte
  | 'venue_rental'       // Alquiler de espacios
  | 'food_drinks'        // Comida y bebidas
  | 'marketing'          // Publicidad y marketing
  | 'equipment'          // Equipos (sonido, etc.)
  | 'maintenance'        // Mantenimiento
  | 'insurance'          // Seguros
  | 'legal_admin'        // Gastos legales/administrativos
  | 'other_expense';     // Otros gastos

export type MemberRole = 
  | 'president'          // Presidente
  | 'treasurer'          // Tesorero
  | 'secretary'          // Secretario
  | 'director'           // Director musical
  | 'musician'           // Músico
  | 'dancer'             // Bailarín
  | 'collaborator'       // Colaborador
  | 'supporter';         // Simpatizante

export type PaymentStatus = 'pending' | 'paid' | 'overdue' | 'exempted';

export type EventStatus = 'planned' | 'active' | 'completed' | 'cancelled';

export interface Member {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: MemberRole;
  joinDate: Date;
  isActive: boolean;
  monthlyFee: number;        // Cuota mensual en euros
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MembershipPayment {
  id: string;
  memberId: string;
  member?: Member;
  month: number;             // 1-12
  year: number;
  amount: number;
  status: PaymentStatus;
  paidDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Event {
  id: string;
  name: string;
  description?: string;
  eventDate: Date;
  location?: string;
  status: EventStatus;
  expectedIncome: number;
  expectedExpenses: number;
  actualIncome: number;
  actualExpenses: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  description: string;
  date: Date;
  eventId?: string;           // Relacionado con un evento específico
  event?: Event;
  memberId?: string;          // Si es pago de socio o gasto para socio
  member?: Member;
  receipt?: string;           // URL del comprobante
  isRecurring: boolean;       // Para gastos/ingresos recurrentes
  recurringFrequency?: 'monthly' | 'quarterly' | 'yearly';
  notes?: string;
  createdBy: string;          // ID del usuario que creó la transacción
  createdAt: Date;
  updatedAt: Date;
}

export interface Budget {
  id: string;
  name: string;
  year: number;
  month?: number;             // null para presupuesto anual
  eventId?: string;           // null para presupuesto general
  event?: Event;
  totalBudgetIncome: number;
  totalBudgetExpenses: number;
  actualIncome: number;
  actualExpenses: number;
  categories: BudgetCategory[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BudgetCategory {
  id: string;
  budgetId: string;
  category: TransactionCategory;
  budgetAmount: number;
  actualAmount: number;
  notes?: string;
}

export interface FinancialReport {
  period: {
    startDate: Date;
    endDate: Date;
  };
  summary: {
    totalIncome: number;
    totalExpenses: number;
    netResult: number;
    membershipIncome: number;
    eventIncome: number;
    operationalExpenses: number;
    eventExpenses: number;
  };
  categoryBreakdown: {
    category: TransactionCategory;
    income: number;
    expenses: number;
    net: number;
  }[];
  membershipStatus: {
    totalMembers: number;
    activeMembers: number;
    paidMembers: number;
    pendingPayments: number;
    overduePayments: number;
    totalMembershipIncome: number;
  };
  eventPerformance: {
    eventId: string;
    eventName: string;
    budgetIncome: number;
    actualIncome: number;
    budgetExpenses: number;
    actualExpenses: number;
    netResult: number;
  }[];
}

// Utilidades para cálculos
export interface AccountingSummary {
  currentBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  yearToDateIncome: number;
  yearToDateExpenses: number;
  pendingMembershipFees: number;
  upcomingExpenses: number;
}