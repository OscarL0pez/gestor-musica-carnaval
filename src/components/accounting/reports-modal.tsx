'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, PieChart, BarChart3, TrendingUp, Euro, Users } from 'lucide-react';

interface ReportsModalProps {
  onClose: () => void;
}

export function ReportsModal({ onClose }: ReportsModalProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  // Datos mock para los reportes
  const currentDate = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long'
  });

  const reportData = {
    monthlyIncome: 0,
    monthlyExpenses: 0,
    totalPendingFees: 2550,
    activeMembers: 17,
    targetAmount: 5000,
    currentBalance: 0
  };

  const incomeCategories = [
    { name: 'Cuotas de componentes', amount: 0, percentage: 0 },
    { name: 'Donaciones', amount: 0, percentage: 0 },
    { name: 'Actuaciones', amount: 0, percentage: 0 },
    { name: 'Patrocinios', amount: 0, percentage: 0 },
    { name: 'Venta de merchandising', amount: 0, percentage: 0 }
  ];

  const expenseCategories = [
    { name: 'Instrumentos y equipos', amount: 0, percentage: 0 },
    { name: 'Vestuario y disfraces', amount: 0, percentage: 0 },
    { name: 'Local de ensayo', amount: 0, percentage: 0 },
    { name: 'Transporte', amount: 0, percentage: 0 },
    { name: 'Actuaciones', amount: 0, percentage: 0 }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-4xl mx-4 max-h-[80vh] overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Reportes Financieros - {currentDate}
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="overflow-y-auto max-h-96 space-y-6">
          
          {/* Resumen Ejecutivo */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <Euro className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-600">Balance Actual</span>
                </div>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(reportData.currentBalance)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-orange-600" />
                  <span className="text-sm text-gray-600">Potencial</span>
                </div>
                <p className="text-2xl font-bold text-orange-600">
                  {formatCurrency(reportData.totalPendingFees)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-600">Componentes</span>
                </div>
                <p className="text-2xl font-bold text-green-600">
                  {reportData.activeMembers}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-purple-600" />
                  <span className="text-sm text-gray-600">Objetivo</span>
                </div>
                <p className="text-2xl font-bold text-purple-600">
                  {formatCurrency(reportData.targetAmount)}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Estado Inicial */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📊 Estado Inicial de la Agrupación</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">🎭 Componentes Fundadores</h4>
                  <p className="text-sm text-blue-700">
                    Se han registrado 17 componentes fundadores con una cuota estándar de €150 cada uno.
                    Esto representa un potencial de ingresos de €2,550.
                  </p>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h4 className="font-medium text-yellow-800 mb-2">⏳ Situación Actual</h4>
                  <p className="text-sm text-yellow-700">
                    La agrupación está en fase inicial. Todos los componentes tienen cuotas pendientes 
                    y no se han registrado ingresos ni gastos aún.
                  </p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">🎯 Próximos Pasos</h4>
                  <p className="text-sm text-green-700">
                    1. Recaudar las cuotas de los componentes fundadores<br/>
                    2. Establecer un fondo base para gastos iniciales<br/>
                    3. Comenzar a registrar gastos en instrumentos y vestuario
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Categorías de Ingresos y Gastos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-green-600">💰 Categorías de Ingresos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {incomeCategories.map((category, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-gray-700">{category.name}</span>
                      <span className="text-sm font-medium text-green-600">
                        {formatCurrency(category.amount)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-2 bg-green-50 rounded">
                  <p className="text-xs text-green-700">
                    💡 Las cuotas de componentes será la principal fuente de ingresos inicial
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-red-600">💸 Categorías de Gastos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {expenseCategories.map((category, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-gray-700">{category.name}</span>
                      <span className="text-sm font-medium text-red-600">
                        {formatCurrency(category.amount)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-2 bg-red-50 rounded">
                  <p className="text-xs text-red-700">
                    💡 Planifica los gastos en instrumentos y vestuario como prioritarios
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Progreso hacia objetivo */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">🎯 Progreso hacia el Objetivo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Objetivo Carnaval 2025:</span>
                  <span className="font-medium">{formatCurrency(reportData.targetAmount)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full flex items-center justify-center"
                    style={{ width: `${Math.max(2, (reportData.currentBalance / reportData.targetAmount) * 100)}%` }}
                  >
                    <span className="text-xs text-white font-medium px-2">0%</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Cuando se recauden las cuotas pendientes: 
                    <span className="font-medium text-green-600 ml-1">
                      {((reportData.totalPendingFees / reportData.targetAmount) * 100).toFixed(1)}% del objetivo
                    </span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

        </CardContent>
      </Card>
    </div>
  );
}