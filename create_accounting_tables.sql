-- Sistema de Contabilidad para Comparsa Boom
-- Creación de tablas para gestión financiera

-- Tabla de miembros de la comparsa
CREATE TABLE members (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR NOT NULL,
    email VARCHAR UNIQUE,
    phone VARCHAR,
    role VARCHAR NOT NULL CHECK (role IN (
        'president', 'treasurer', 'secretary', 'director', 
        'musician', 'dancer', 'collaborator', 'supporter'
    )),
    join_date DATE NOT NULL DEFAULT CURRENT_DATE,
    is_active BOOLEAN NOT NULL DEFAULT true,
    monthly_fee DECIMAL(10,2) NOT NULL DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Tabla de eventos de la comparsa
CREATE TABLE events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    location VARCHAR,
    status VARCHAR NOT NULL DEFAULT 'planned' CHECK (status IN (
        'planned', 'active', 'completed', 'cancelled'
    )),
    expected_income DECIMAL(10,2) NOT NULL DEFAULT 0,
    expected_expenses DECIMAL(10,2) NOT NULL DEFAULT 0,
    actual_income DECIMAL(10,2) NOT NULL DEFAULT 0,
    actual_expenses DECIMAL(10,2) NOT NULL DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Tabla de transacciones (ingresos y gastos)
CREATE TABLE transactions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    type VARCHAR NOT NULL CHECK (type IN ('income', 'expense')),
    category VARCHAR NOT NULL CHECK (category IN (
        -- Ingresos
        'membership_fees', 'donations', 'performances', 'ticket_sales', 
        'merchandise', 'subsidies', 'other_income',
        -- Gastos  
        'costumes', 'instruments', 'transport', 'venue_rental', 
        'food_drinks', 'marketing', 'equipment', 'maintenance',
        'insurance', 'legal_admin', 'other_expense'
    )),
    amount DECIMAL(10,2) NOT NULL,
    description TEXT NOT NULL,
    transaction_date DATE NOT NULL DEFAULT CURRENT_DATE,
    event_id UUID REFERENCES events(id) ON DELETE SET NULL,
    member_id UUID REFERENCES members(id) ON DELETE SET NULL,
    receipt_url VARCHAR, -- URL del comprobante almacenado
    is_recurring BOOLEAN NOT NULL DEFAULT false,
    recurring_frequency VARCHAR CHECK (recurring_frequency IN ('monthly', 'quarterly', 'yearly')),
    notes TEXT,
    created_by VARCHAR NOT NULL, -- ID del usuario que creó la transacción
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Tabla de pagos de cuotas de miembros
CREATE TABLE membership_payments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    member_id UUID REFERENCES members(id) ON DELETE CASCADE NOT NULL,
    month INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
    year INTEGER NOT NULL CHECK (year >= 2020),
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR NOT NULL DEFAULT 'pending' CHECK (status IN (
        'pending', 'paid', 'overdue', 'exempted'
    )),
    paid_date DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    
    -- Evitar pagos duplicados por miembro/mes/año
    UNIQUE(member_id, month, year)
);

-- Tabla de presupuestos
CREATE TABLE budgets (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR NOT NULL,
    year INTEGER NOT NULL CHECK (year >= 2020),
    month INTEGER CHECK (month >= 1 AND month <= 12), -- NULL para presupuesto anual
    event_id UUID REFERENCES events(id) ON DELETE CASCADE, -- NULL para presupuesto general
    total_budget_income DECIMAL(10,2) NOT NULL DEFAULT 0,
    total_budget_expenses DECIMAL(10,2) NOT NULL DEFAULT 0,
    actual_income DECIMAL(10,2) NOT NULL DEFAULT 0,
    actual_expenses DECIMAL(10,2) NOT NULL DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Tabla de categorías de presupuesto
CREATE TABLE budget_categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    budget_id UUID REFERENCES budgets(id) ON DELETE CASCADE NOT NULL,
    category VARCHAR NOT NULL CHECK (category IN (
        -- Ingresos
        'membership_fees', 'donations', 'performances', 'ticket_sales', 
        'merchandise', 'subsidies', 'other_income',
        -- Gastos  
        'costumes', 'instruments', 'transport', 'venue_rental', 
        'food_drinks', 'marketing', 'equipment', 'maintenance',
        'insurance', 'legal_admin', 'other_expense'
    )),
    budget_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    actual_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    notes TEXT,
    
    -- Evitar categorías duplicadas por presupuesto
    UNIQUE(budget_id, category)
);

-- Índices para mejorar performance
CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_transactions_type_category ON transactions(type, category);
CREATE INDEX idx_transactions_event ON transactions(event_id);
CREATE INDEX idx_transactions_member ON transactions(member_id);
CREATE INDEX idx_membership_payments_member ON membership_payments(member_id);
CREATE INDEX idx_membership_payments_status ON membership_payments(status);
CREATE INDEX idx_membership_payments_period ON membership_payments(year, month);
CREATE INDEX idx_events_date ON events(event_date);
CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_members_active ON members(is_active);
CREATE INDEX idx_members_role ON members(role);

-- Triggers para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_members_updated_at BEFORE UPDATE ON members
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON transactions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_membership_payments_updated_at BEFORE UPDATE ON membership_payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_budgets_updated_at BEFORE UPDATE ON budgets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Función para generar cuotas automáticamente para todos los miembros activos
CREATE OR REPLACE FUNCTION generate_monthly_fees(target_year INTEGER, target_month INTEGER)
RETURNS INTEGER AS $$
DECLARE
    member_record RECORD;
    inserted_count INTEGER := 0;
BEGIN
    FOR member_record IN 
        SELECT id, monthly_fee 
        FROM members 
        WHERE is_active = true AND monthly_fee > 0
    LOOP
        INSERT INTO membership_payments (member_id, month, year, amount, status)
        VALUES (
            member_record.id, 
            target_month, 
            target_year, 
            member_record.monthly_fee, 
            'pending'
        )
        ON CONFLICT (member_id, month, year) DO NOTHING;
        
        GET DIAGNOSTICS inserted_count = ROW_COUNT;
    END LOOP;
    
    RETURN inserted_count;
END;
$$ LANGUAGE plpgsql;

-- Vista para resumen financiero rápido
CREATE VIEW financial_summary AS
SELECT 
    COALESCE(income.total, 0) as total_income,
    COALESCE(expenses.total, 0) as total_expenses,
    COALESCE(income.total, 0) - COALESCE(expenses.total, 0) as current_balance,
    COALESCE(income.this_month, 0) as monthly_income,
    COALESCE(expenses.this_month, 0) as monthly_expenses,
    COALESCE(income.this_year, 0) as ytd_income,
    COALESCE(expenses.this_year, 0) as ytd_expenses
FROM 
    (SELECT 
        SUM(amount) as total,
        SUM(CASE WHEN EXTRACT(MONTH FROM transaction_date) = EXTRACT(MONTH FROM CURRENT_DATE) 
                 AND EXTRACT(YEAR FROM transaction_date) = EXTRACT(YEAR FROM CURRENT_DATE)
                 THEN amount ELSE 0 END) as this_month,
        SUM(CASE WHEN EXTRACT(YEAR FROM transaction_date) = EXTRACT(YEAR FROM CURRENT_DATE)
                 THEN amount ELSE 0 END) as this_year
     FROM transactions WHERE type = 'income') income
CROSS JOIN
    (SELECT 
        SUM(amount) as total,
        SUM(CASE WHEN EXTRACT(MONTH FROM transaction_date) = EXTRACT(MONTH FROM CURRENT_DATE) 
                 AND EXTRACT(YEAR FROM transaction_date) = EXTRACT(YEAR FROM CURRENT_DATE)
                 THEN amount ELSE 0 END) as this_month,
        SUM(CASE WHEN EXTRACT(YEAR FROM transaction_date) = EXTRACT(YEAR FROM CURRENT_DATE)
                 THEN amount ELSE 0 END) as this_year
     FROM transactions WHERE type = 'expense') expenses;

-- Políticas RLS (Row Level Security)
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE budget_categories ENABLE ROW LEVEL SECURITY;

-- Política básica: usuarios autenticados pueden leer todo
CREATE POLICY "Enable read access for authenticated users" ON members FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Enable read access for authenticated users" ON events FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Enable read access for authenticated users" ON transactions FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Enable read access for authenticated users" ON membership_payments FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Enable read access for authenticated users" ON budgets FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Enable read access for authenticated users" ON budget_categories FOR SELECT USING (auth.role() = 'authenticated');

-- Políticas de escritura: solo usuarios autenticados pueden insertar/actualizar
CREATE POLICY "Enable insert for authenticated users" ON members FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Enable update for authenticated users" ON members FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON events FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Enable update for authenticated users" ON events FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON transactions FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Enable update for authenticated users" ON transactions FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON membership_payments FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Enable update for authenticated users" ON membership_payments FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON budgets FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Enable update for authenticated users" ON budgets FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON budget_categories FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Enable update for authenticated users" ON budget_categories FOR UPDATE USING (auth.role() = 'authenticated');