'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Users } from 'lucide-react';

interface MemberFormProps {
  onSubmit: (member: MemberFormData) => void;
  onCancel: () => void;
}

export interface MemberFormData {
  name: string;
  role: string;
  membershipFee: number;
  joinDate: string;
}

export function MemberForm({ onSubmit, onCancel }: MemberFormProps) {
  const [formData, setFormData] = useState<MemberFormData>({
    name: '',
    role: 'componente',
    membershipFee: 150.00,
    joinDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim()) {
      onSubmit(formData);
    }
  };

  const roles = [
    'componente',
    'componente-fundador',
    'directiva',
    'tesorero',
    'secretario',
    'presidente'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Añadir Nuevo Componente
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onCancel}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombre */}
            <div>
              <label className="text-sm font-medium mb-2 block">Nombre completo</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nombre y apellidos"
                required
              />
            </div>

            {/* Rol */}
            <div>
              <label className="text-sm font-medium mb-2 block">Rol en la agrupación</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role.charAt(0).toUpperCase() + role.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>

            {/* Cuota anual */}
            <div>
              <label className="text-sm font-medium mb-2 block">Cuota anual (€)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.membershipFee || ''}
                onChange={(e) => setFormData({...formData, membershipFee: parseFloat(e.target.value) || 0})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="150.00"
                required
              />
            </div>

            {/* Fecha de alta */}
            <div>
              <label className="text-sm font-medium mb-2 block">Fecha de alta</label>
              <input
                type="date"
                value={formData.joinDate}
                onChange={(e) => setFormData({...formData, joinDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Botones */}
            <div className="flex gap-2 pt-4">
              <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
                Cancelar
              </Button>
              <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                Añadir Componente
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}