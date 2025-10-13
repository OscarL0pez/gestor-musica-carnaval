'use client';

import { AccountingDashboard } from '@/components/accounting/accounting-dashboard';

export default function AccountingPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <AccountingDashboard 
          onAddTransaction={() => console.log('Add transaction')}
          onAddMember={() => console.log('Add member')}
          onViewReports={() => console.log('View reports')}
          onViewComponents={() => console.log('View components')}
        />
      </div>
    </div>
  );
}