'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Euro, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar, 
  AlertCircle,
  Plus,
  PieChart,
  BarChart3,
  CreditCard
} from 'lucide-react';

interface AccountingDashboardProps {
  summary?: {
    currentBalance: number;
    monthlyIncome: number;
    monthlyExpenses: number;
    yearToDateIncome: number;
    yearToDateExpenses: number;
    pendingMembershipFees: number;
    upcomingExpenses: number;
  };
  isAdmin?: boolean;
  onAddTransaction?: () => void;
  onAddMember?: () => void;
  onViewReports?: () => void;
  onViewComponents?: () => void;
}

export function AccountingDashboard({ 
  summary,
  isAdmin = false,
  onAddTransaction,
  onAddMember,
  onViewReports,
  onViewComponents
}: AccountingDashboardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const getBalanceColor = (balance: number) => {
    if (balance > 1000) return 'text-green-600';
    if (balance > 0) return 'text-yellow-600';
    return 'text-red-600';
  };

  const mockSummary = {
    currentBalance: 0.00,
    monthlyIncome: 0.00,
    monthlyExpenses: 0.00,
    yearToDateIncome: 0.00,
    yearToDateExpenses: 0.00,
    pendingMembershipFees: 2550.00, // 17 componentes × 150€ cada uno
    upcomingExpenses: 0.00
  };

  const displaySummary = summary || mockSummary;
  const netMonthly = displaySummary.monthlyIncome - displaySummary.monthlyExpenses;
  const netYTD = displaySummary.yearToDateIncome - displaySummary.yearToDateExpenses;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isAdmin ? '💰 Contabilidad La Junquillera' : '📊 Presupuestos La Junquillera'}
          </h1>
          <p className="text-gray-600 mt-1">
            {isAdmin ? 'Gestión financiera de la comparsa' : 'Transparencia financiera de la comparsa'}
          </p>
        </div>
        {isAdmin && (
          <div className="flex gap-2">
            <Button onClick={onAddTransaction} className="bg-green-600 hover:bg-green-700">
              <Plus className="h-4 w-4 mr-2" />
              Transacción
            </Button>
            <Button onClick={onViewReports} variant="outline">
              <PieChart className="h-4 w-4 mr-2" />
              Reportes
            </Button>
          </div>
        )}
        {!isAdmin && (
          <div className="flex gap-2">
            <Button onClick={onViewReports} variant="outline">
              <PieChart className="h-4 w-4 mr-2" />
              Ver Reportes
            </Button>
          </div>
        )}
      </div>

      {/* Resumen Financiero Principal */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Balance Actual */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Balance Actual</CardTitle>
            <Euro className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getBalanceColor(displaySummary.currentBalance)}`}>
              {formatCurrency(displaySummary.currentBalance)}
            </div>
            <p className="text-xs text-muted-foreground">
              Saldo disponible en caja
            </p>
          </CardContent>
        </Card>

        {/* Resultado Mensual */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resultado Mensual</CardTitle>
            {netMonthly >= 0 ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-600" />
            )}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netMonthly >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(netMonthly)}
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(displaySummary.monthlyIncome)} ingresos - {formatCurrency(displaySummary.monthlyExpenses)} gastos
            </p>
          </CardContent>
        </Card>

        {/* Cuotas Pendientes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cuotas Pendientes</CardTitle>
            <CreditCard className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(displaySummary.pendingMembershipFees)}
            </div>
            <p className="text-xs text-muted-foreground">
              Por cobrar a componentes
            </p>
          </CardContent>
        </Card>

        {/* Resultado Anual */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resultado 2025</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netYTD >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(netYTD)}
            </div>
            <p className="text-xs text-muted-foreground">
              Beneficio año en curso
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Acciones Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Información Financiera */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Euro className="h-5 w-5 text-green-600" />
              {isAdmin ? 'Transacciones' : 'Información Financiera'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {isAdmin && (
              <Button onClick={onAddTransaction} className="w-full bg-green-600 hover:bg-green-700">
                <Plus className="h-4 w-4 mr-2" />
                Registrar Ingreso/Gasto
              </Button>
            )}
            <div className="text-sm text-gray-600 space-y-1">
              <div className="flex justify-between">
                <span>Ingresos del mes:</span>
                <span className="text-green-600 font-medium">
                  {formatCurrency(displaySummary.monthlyIncome)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Gastos del mes:</span>
                <span className="text-red-600 font-medium">
                  {formatCurrency(displaySummary.monthlyExpenses)}
                </span>
              </div>
              {!isAdmin && (
                <div className="mt-2 p-2 bg-blue-50 rounded">
                  <p className="text-xs text-blue-700">
                    🎭 ¡Bienvenido al sistema financiero de la agrupación! Aquí verás el progreso en tiempo real.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Información de Componentes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              {isAdmin ? 'Componentes' : 'Estado de Componentes'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              {isAdmin && (
                <Button onClick={onAddMember} variant="outline" className="flex-1">
                  <Plus className="h-4 w-4 mr-2" />
                  Añadir Componente
                </Button>
              )}
              <Button onClick={onViewComponents} variant="outline" className={isAdmin ? "flex-1" : "w-full"}>
                <Users className="h-4 w-4 mr-2" />
                Ver Lista
              </Button>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <div className="flex justify-between">
                <span>Componentes activos:</span>
                <span className="font-medium">17</span>
              </div>
              <div className="flex justify-between">
                <span>Cuotas al día:</span>
                <span className="text-green-600 font-medium">0</span>
              </div>
              {isAdmin ? (
                <div className="flex justify-between">
                  <span>Pagos pendientes:</span>
                  <span className="text-orange-600 font-medium">17</span>
                </div>
              ) : (
                <div className="flex justify-between">
                  <span>Participación:</span>
                  <span className="text-blue-600 font-medium">100%</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Resumen Financiero */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            {isAdmin ? 'Resumen Financiero General' : 'Transparencia Financiera'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {!isAdmin && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800 font-medium mb-1">
                  � ¡17 componentes fundadores registrados!
                </p>
                <p className="text-xs text-green-700">
                  Ya tenemos nuestro grupo base. Ahora necesitamos que todos regularicen sus cuotas 
                  para empezar a generar los fondos necesarios para la agrupación.
                </p>
              </div>
            )}
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">
                  {isAdmin ? 'Balance General' : 'Fondos Disponibles'}
                </span>
                <span className="text-lg font-bold text-blue-600">
                  {formatCurrency(displaySummary.currentBalance)}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{
                    width: `${Math.max(5, Math.min(100, (displaySummary.currentBalance / 5000) * 100))}%`
                  }}
                ></div>
              </div>
              {!isAdmin && (
                <p className="text-xs text-gray-500 mt-1">
                  Objetivo: €5,000 para la temporada de Carnaval 2025
                </p>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(displaySummary.yearToDateIncome)}
                </div>
                <div className="text-sm text-gray-600">
                  {isAdmin ? 'Ingresos del Año' : 'Total Recaudado 2025'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {formatCurrency(displaySummary.yearToDateExpenses)}
                </div>
                <div className="text-sm text-gray-600">
                  {isAdmin ? 'Gastos del Año' : 'Total Invertido 2025'}
                </div>
              </div>
            </div>
            
            {!isAdmin && (
              <div className="mt-4 p-2 bg-blue-50 rounded border-l-4 border-blue-500">
                <p className="text-xs text-blue-700">
                  <strong>Próxima actualización:</strong> Los datos se actualizan cada vez que se registra una nueva transacción.
                  Para dudas específicas, contacta con la directiva.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Alertas y Notificaciones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            {isAdmin ? 'Alertas Financieras' : 'Información Importante'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {displaySummary.pendingMembershipFees > 0 && (
              <div className="flex items-center gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-orange-800">
                    {isAdmin ? 'Cuotas pendientes por cobrar' : 'Recordatorio de cuotas'}
                  </p>
                  <p className="text-sm text-orange-700">
                    {isAdmin 
                      ? `Hay ${formatCurrency(displaySummary.pendingMembershipFees)} en cuotas sin pagar.`
                      : 'Algunos componentes tienen cuotas pendientes. Si eres uno de ellos, por favor ponte al día.'
                    }
                  </p>
                </div>
              </div>
            )}
            
            {displaySummary.upcomingExpenses > 0 && (
              <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <Calendar className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-800">
                    {isAdmin ? 'Gastos programados' : 'Próximas inversiones'}
                  </p>
                  <p className="text-sm text-blue-700">
                    {isAdmin 
                      ? `Próximos gastos estimados: ${formatCurrency(displaySummary.upcomingExpenses)}`
                      : 'La comparsa tiene gastos programados para mejorar nuestros espectáculos.'
                    }
                  </p>
                </div>
              </div>
            )}

            {displaySummary.currentBalance < 500 && (
              <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">
                    {isAdmin ? 'Balance bajo' : 'Situación financiera ajustada'}
                  </p>
                  <p className="text-sm text-red-700">
                    {isAdmin
                      ? 'El balance actual está por debajo del mínimo recomendado (500€).'
                      : 'Necesitamos el apoyo de todos para mantener las actividades de la comparsa.'
                    }
                  </p>
                </div>
              </div>
            )}

            {!isAdmin && (
              <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-800">
                    🚀 ¡Construyamos juntos nuestra agrupación!
                  </p>
                  <p className="text-sm text-green-700">
                    Cada euro cuenta y cada componente puede ver exactamente cómo crecemos.
                    ¿Dudas? Contacta con la directiva.
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}