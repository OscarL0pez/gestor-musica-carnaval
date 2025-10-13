'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Member, 
  Transaction, 
  Event, 
  MembershipPayment, 
  Budget,
  FinancialReport,
  AccountingSummary,
  TransactionType,
  TransactionCategory,
  PaymentStatus 
} from '@/types/accounting';

export function useAccounting() {
  const [members, setMembers] = useState<Member[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [membershipPayments, setMembershipPayments] = useState<MembershipPayment[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [summary, setSummary] = useState<AccountingSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar datos iniciales
  useEffect(() => {
    const initData = async () => {
      try {
        setLoading(true);
        setError(null);
        // Por ahora, mantenemos datos mock
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading data');
        setLoading(false);
      }
    };
    
    initData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);
      setError(null);

      await Promise.all([
        loadMembers(),
        loadTransactions(),
        loadEvents(),
        loadMembershipPayments(),
        loadBudgets(),
        loadSummary()
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading data');
    } finally {
      setLoading(false);
    }
  };

  // MEMBERS
  const loadMembers = async () => {
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .order('name');
    
    if (error) throw error;
    setMembers(data || []);
  };

  const createMember = async (memberData: Omit<Member, 'id' | 'createdAt' | 'updatedAt'>) => {
    const { data, error } = await supabase
      .from('members')
      .insert([{
        name: memberData.name,
        email: memberData.email,
        phone: memberData.phone,
        role: memberData.role,
        join_date: memberData.joinDate.toISOString().split('T')[0],
        is_active: memberData.isActive,
        monthly_fee: memberData.monthlyFee,
        notes: memberData.notes
      }])
      .select()
      .single();

    if (error) throw error;
    await loadMembers();
    return data;
  };

  const updateMember = async (id: string, memberData: Partial<Member>) => {
    const updateData: Record<string, string | number | boolean | Date> = {};
    if (memberData.name) updateData.name = memberData.name;
    if (memberData.email !== undefined) updateData.email = memberData.email;
    if (memberData.phone !== undefined) updateData.phone = memberData.phone;
    if (memberData.role) updateData.role = memberData.role;
    if (memberData.joinDate) updateData.join_date = memberData.joinDate.toISOString().split('T')[0];
    if (memberData.isActive !== undefined) updateData.is_active = memberData.isActive;
    if (memberData.monthlyFee !== undefined) updateData.monthly_fee = memberData.monthlyFee;
    if (memberData.notes !== undefined) updateData.notes = memberData.notes;

    const { error } = await supabase
      .from('members')
      .update(updateData)
      .eq('id', id);

    if (error) throw error;
    await loadMembers();
  };

  // TRANSACTIONS
  const loadTransactions = async () => {
    const { data, error } = await supabase
      .from('transactions')
      .select(`
        *,
        events:event_id(name),
        members:member_id(name)
      `)
      .order('transaction_date', { ascending: false });
    
    if (error) throw error;
    
    const formattedTransactions = (data || []).map(t => ({
      ...t,
      date: new Date(t.transaction_date),
      createdAt: new Date(t.created_at),
      updatedAt: new Date(t.updated_at),
      event: t.events ? { name: t.events.name } : undefined,
      member: t.members ? { name: t.members.name } : undefined
    }));
    
    setTransactions(formattedTransactions as Transaction[]);
  };

  const createTransaction = async (transactionData: {
    type: TransactionType;
    category: TransactionCategory;
    amount: number;
    description: string;
    date: Date;
    eventId?: string;
    memberId?: string;
    receiptUrl?: string;
    isRecurring?: boolean;
    recurringFrequency?: 'monthly' | 'quarterly' | 'yearly';
    notes?: string;
  }) => {
    const { data, error } = await supabase
      .from('transactions')
      .insert([{
        type: transactionData.type,
        category: transactionData.category,
        amount: transactionData.amount,
        description: transactionData.description,
        transaction_date: transactionData.date.toISOString().split('T')[0],
        event_id: transactionData.eventId,
        member_id: transactionData.memberId,
        receipt_url: transactionData.receiptUrl,
        is_recurring: transactionData.isRecurring || false,
        recurring_frequency: transactionData.recurringFrequency,
        notes: transactionData.notes,
        created_by: 'current_user' // TODO: usar ID real del usuario
      }])
      .select()
      .single();

    if (error) throw error;
    await loadTransactions();
    await loadSummary();
    return data;
  };

  // EVENTS
  const loadEvents = async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: false });
    
    if (error) throw error;
    
    const formattedEvents = (data || []).map(e => ({
      ...e,
      eventDate: new Date(e.event_date),
      createdAt: new Date(e.created_at),
      updatedAt: new Date(e.updated_at)
    }));
    
    setEvents(formattedEvents as Event[]);
  };

  const createEvent = async (eventData: Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'actualIncome' | 'actualExpenses'>) => {
    const { data, error } = await supabase
      .from('events')
      .insert([{
        name: eventData.name,
        description: eventData.description,
        event_date: eventData.eventDate.toISOString().split('T')[0],
        location: eventData.location,
        status: eventData.status,
        expected_income: eventData.expectedIncome,
        expected_expenses: eventData.expectedExpenses,
        notes: eventData.notes
      }])
      .select()
      .single();

    if (error) throw error;
    await loadEvents();
    return data;
  };

  // MEMBERSHIP PAYMENTS
  const loadMembershipPayments = async () => {
    const { data, error } = await supabase
      .from('membership_payments')
      .select(`
        *,
        members:member_id(name, email)
      `)
      .order('year', { ascending: false })
      .order('month', { ascending: false });
    
    if (error) throw error;
    
    const formattedPayments = (data || []).map(p => ({
      ...p,
      paidDate: p.paid_date ? new Date(p.paid_date) : undefined,
      createdAt: new Date(p.created_at),
      updatedAt: new Date(p.updated_at),
      member: p.members ? { name: p.members.name, email: p.members.email } : undefined
    }));
    
    setMembershipPayments(formattedPayments as MembershipPayment[]);
  };

  const updatePaymentStatus = async (paymentId: string, status: PaymentStatus, paidDate?: Date) => {
    const { error } = await supabase
      .from('membership_payments')
      .update({
        status,
        paid_date: paidDate ? paidDate.toISOString().split('T')[0] : null
      })
      .eq('id', paymentId);

    if (error) throw error;
    await loadMembershipPayments();
    await loadSummary();
  };

  const generateMonthlyFees = async (year: number, month: number) => {
    const { data, error } = await supabase.rpc('generate_monthly_fees', {
      target_year: year,
      target_month: month
    });

    if (error) throw error;
    await loadMembershipPayments();
    return data;
  };

  // BUDGETS
  const loadBudgets = async () => {
    const { data, error } = await supabase
      .from('budgets')
      .select(`
        *,
        events:event_id(name),
        budget_categories(*)
      `)
      .order('year', { ascending: false });
    
    if (error) throw error;
    
    const formattedBudgets = (data || []).map(b => ({
      ...b,
      createdAt: new Date(b.created_at),
      updatedAt: new Date(b.updated_at),
      event: b.events ? { name: b.events.name } : undefined,
      categories: b.budget_categories || []
    }));
    
    setBudgets(formattedBudgets as Budget[]);
  };

  // SUMMARY
  const loadSummary = async () => {
    const { data, error } = await supabase
      .from('financial_summary')
      .select('*')
      .single();
    
    if (error) throw error;
    
    // Calcular cuotas pendientes
    const { data: pendingPayments } = await supabase
      .from('membership_payments')
      .select('amount')
      .eq('status', 'pending');
    
    const pendingMembershipFees = (pendingPayments || []).reduce((sum, p) => sum + p.amount, 0);
    
    setSummary({
      currentBalance: data.current_balance || 0,
      monthlyIncome: data.monthly_income || 0,
      monthlyExpenses: data.monthly_expenses || 0,
      yearToDateIncome: data.ytd_income || 0,
      yearToDateExpenses: data.ytd_expenses || 0,
      pendingMembershipFees,
      upcomingExpenses: 0 // TODO: calcular gastos programados
    });
  };

  // Función para generar reportes
  const generateReport = async (startDate: Date, endDate: Date): Promise<FinancialReport> => {
    // Esta función generaría un reporte completo
    // Por simplicidad, devolvemos un reporte básico
    const { data: reportTransactions } = await supabase
      .from('transactions')
      .select('*')
      .gte('transaction_date', startDate.toISOString().split('T')[0])
      .lte('transaction_date', endDate.toISOString().split('T')[0]);

    const income = (reportTransactions || [])
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = (reportTransactions || [])
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      period: { startDate, endDate },
      summary: {
        totalIncome: income,
        totalExpenses: expenses,
        netResult: income - expenses,
        membershipIncome: 0,
        eventIncome: 0,
        operationalExpenses: 0,
        eventExpenses: 0
      },
      categoryBreakdown: [],
      membershipStatus: {
        totalMembers: members.length,
        activeMembers: members.filter(m => m.isActive).length,
        paidMembers: 0,
        pendingPayments: 0,
        overduePayments: 0,
        totalMembershipIncome: 0
      },
      eventPerformance: []
    };
  };

  return {
    // Data
    members,
    transactions,
    events,
    membershipPayments,
    budgets,
    summary,
    loading,
    error,

    // Actions
    loadAllData,
    createMember,
    updateMember,
    createTransaction,
    createEvent,
    updatePaymentStatus,
    generateMonthlyFees,
    generateReport,

    // Utilities
    getCategoryLabel: (category: TransactionCategory) => {
      const labels: Record<TransactionCategory, string> = {
        // Ingresos
        membership_fees: 'Cuotas de Socios',
        donations: 'Donaciones',
        performances: 'Actuaciones',
        ticket_sales: 'Venta de Entradas',
        merchandise: 'Merchandising',
        subsidies: 'Subsidios',
        other_income: 'Otros Ingresos',
        
        // Gastos
        costumes: 'Vestuario',
        instruments: 'Instrumentos',
        transport: 'Transporte',
        venue_rental: 'Alquiler de Espacios',
        food_drinks: 'Comida y Bebidas',
        marketing: 'Marketing',
        equipment: 'Equipos',
        maintenance: 'Mantenimiento',
        insurance: 'Seguros',
        legal_admin: 'Gastos Administrativos',
        other_expense: 'Otros Gastos'
      };
      return labels[category] || category;
    },

    getRoleLabel: (role: string) => {
      const roles: Record<string, string> = {
        president: 'Presidente',
        treasurer: 'Tesorero',
        secretary: 'Secretario',
        director: 'Director Musical',
        musician: 'Músico',
        dancer: 'Bailarín',
        collaborator: 'Colaborador',
        supporter: 'Simpatizante'
      };
      return roles[role] || role;
    }
  };
}