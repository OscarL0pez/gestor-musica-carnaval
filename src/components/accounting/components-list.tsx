'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Users, Euro, AlertCircle } from 'lucide-react';

interface ComponentsListProps {
  onClose: () => void;
}

interface Component {
  id: string;
  name: string;
  pendingAmount: number;
  lastPayment: string;
}

export function ComponentsList({ onClose }: ComponentsListProps) {
  const components: Component[] = [
    { id: '1', name: 'Oscar', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '2', name: 'Bartolo', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '3', name: 'Antonio Aragón', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '4', name: 'Antonio Moreno', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '5', name: 'Cristóbal', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '6', name: 'Edu', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '7', name: 'Francis', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '8', name: 'Isra', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '9', name: 'Iván', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '10', name: 'José Daniel', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '11', name: 'José Luis', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '12', name: 'Luismi', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '13', name: 'Dani Miloja', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '14', name: 'Manolo Zurdo', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '15', name: 'Dani Calvar', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '16', name: 'Sergio', pendingAmount: 150, lastPayment: 'Nunca' },
    { id: '17', name: 'Chema', pendingAmount: 150, lastPayment: 'Nunca' }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const totalPending = components.reduce((sum, component) => sum + component.pendingAmount, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Componentes de la Agrupación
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
          <div className="flex items-center gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            <div>
              <p className="text-sm font-medium text-orange-800">
                Total pendiente: {formatCurrency(totalPending)}
              </p>
              <p className="text-xs text-orange-600">
                17 componentes con cuotas pendientes
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="overflow-y-auto max-h-96">
          <div className="space-y-2">
            {components.map((component) => (
              <div
                key={component.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{component.name}</p>
                  <p className="text-sm text-gray-500">
                    Último pago: {component.lastPayment}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-orange-600">
                    {formatCurrency(component.pendingAmount)}
                  </p>
                  <p className="text-xs text-gray-500">Pendiente</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm font-medium text-blue-800 mb-1">
              💡 Información sobre cuotas
            </p>
            <p className="text-xs text-blue-700">
              Cuota estándar: 150€. Estos son los componentes fundadores que iniciaron el proyecto.
              Las cuotas se pueden pagar mensualmente (15€) o de una vez (150€ anuales).
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}