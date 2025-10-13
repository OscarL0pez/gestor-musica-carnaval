-- Datos de ejemplo para el sistema de contabilidad de Comparsa Boom
-- Ejecutar después de crear las tablas principales

-- Insertar miembros de ejemplo
INSERT INTO members (name, email, phone, role, join_date, monthly_fee) VALUES
('Carlos Martínez', 'carlos@boom.com', '+34666111222', 'president', '2023-01-15', 25.00),
('Ana García', 'ana@boom.com', '+34666333444', 'treasurer', '2023-01-15', 25.00),
('Luis Rodríguez', 'luis@boom.com', '+34666555666', 'secretary', '2023-02-01', 25.00),
('María Fernández', 'maria@boom.com', '+34666777888', 'director', '2023-02-01', 25.00),
('José Antonio', 'jose@boom.com', '+34666999000', 'musician', '2023-03-10', 20.00),
('Carmen López', 'carmen@boom.com', '+34677111222', 'musician', '2023-03-10', 20.00),
('Fernando Ruiz', 'fernando@boom.com', '+34677333444', 'musician', '2023-04-05', 20.00),
('Isabel Moreno', 'isabel@boom.com', '+34677555666', 'dancer', '2023-04-15', 15.00),
('Antonio Jiménez', 'antonio@boom.com', '+34677777888', 'dancer', '2023-05-01', 15.00),
('Rocío Vargas', 'rocio@boom.com', '+34677999000', 'dancer', '2023-05-10', 15.00),
('Pablo Herrera', 'pablo@boom.com', '+34688111222', 'collaborator', '2023-06-01', 10.00),
('Silvia Castro', 'silvia@boom.com', '+34688333444', 'supporter', '2023-07-15', 5.00);

-- Insertar eventos
INSERT INTO events (name, description, event_date, location, status, expected_income, expected_expenses) VALUES
('Carnaval de Cádiz 2024', 'Participación oficial en el Carnaval de Cádiz', '2024-02-10', 'Gran Teatro Falla, Cádiz', 'completed', 3000.00, 2500.00),
('Festival de Verano 2024', 'Actuación en festival local', '2024-07-20', 'Plaza Mayor', 'completed', 800.00, 600.00),
('Actuación Navideña', 'Concierto navideño benéfico', '2024-12-15', 'Centro Cultural', 'completed', 500.00, 300.00),
('Carnaval de Cádiz 2025', 'Participación oficial en el Carnaval de Cádiz', '2025-03-02', 'Gran Teatro Falla, Cádiz', 'planned', 3500.00, 2800.00),
('Ensayos Generales 2025', 'Preparación para Carnaval 2025', '2025-01-15', 'Local de ensayos', 'active', 0.00, 800.00);

-- Obtener IDs de eventos para referencias
DO $$
DECLARE
    carnaval_2024_id UUID;
    festival_verano_id UUID;
    navidad_id UUID;
    carnaval_2025_id UUID;
    ensayos_id UUID;
    carlos_id UUID;
    ana_id UUID;
BEGIN
    -- Obtener IDs de eventos
    SELECT id INTO carnaval_2024_id FROM events WHERE name = 'Carnaval de Cádiz 2024';
    SELECT id INTO festival_verano_id FROM events WHERE name = 'Festival de Verano 2024';
    SELECT id INTO navidad_id FROM events WHERE name = 'Actuación Navideña';
    SELECT id INTO carnaval_2025_id FROM events WHERE name = 'Carnaval de Cádiz 2025';
    SELECT id INTO ensayos_id FROM events WHERE name = 'Ensayos Generales 2025';
    
    -- Obtener IDs de algunos miembros
    SELECT id INTO carlos_id FROM members WHERE name = 'Carlos Martínez';
    SELECT id INTO ana_id FROM members WHERE name = 'Ana García';

    -- Insertar transacciones de ejemplo
    
    -- INGRESOS
    -- Cuotas de socios (algunos ejemplos)
    INSERT INTO transactions (type, category, amount, description, transaction_date, created_by) VALUES
    ('income', 'membership_fees', 300.00, 'Cuotas enero 2024 - varios socios', '2024-01-31', 'admin'),
    ('income', 'membership_fees', 280.00, 'Cuotas febrero 2024 - varios socios', '2024-02-29', 'admin'),
    ('income', 'membership_fees', 320.00, 'Cuotas marzo 2024 - varios socios', '2024-03-31', 'admin');
    
    -- Donaciones
    INSERT INTO transactions (type, category, amount, description, transaction_date, created_by) VALUES
    ('income', 'donations', 150.00, 'Donación anónima para vestuario', '2024-01-15', 'admin'),
    ('income', 'donations', 200.00, 'Donación del Ayuntamiento', '2024-02-01', 'admin'),
    ('income', 'donations', 75.00, 'Donación de simpatizante', '2024-06-10', 'admin');
    
    -- Ingresos por actuaciones
    INSERT INTO transactions (type, category, amount, description, transaction_date, event_id, created_by) VALUES
    ('income', 'performances', 2800.00, 'Premio Carnaval de Cádiz 2024', '2024-02-15', carnaval_2024_id, 'admin'),
    ('income', 'performances', 750.00, 'Cachet Festival de Verano', '2024-07-21', festival_verano_id, 'admin'),
    ('income', 'performances', 400.00, 'Colecta concierto navideño', '2024-12-15', navidad_id, 'admin');
    
    -- Venta de merchandising
    INSERT INTO transactions (type, category, amount, description, transaction_date, created_by) VALUES
    ('income', 'merchandise', 120.00, 'Venta de camisetas en Carnaval', '2024-02-12', 'admin'),
    ('income', 'merchandise', 80.00, 'Venta de CDs y pegatinas', '2024-07-20', 'admin');
    
    -- GASTOS
    -- Vestuario
    INSERT INTO transactions (type, category, amount, description, transaction_date, event_id, created_by) VALUES
    ('expense', 'costumes', 800.00, 'Trajes para Carnaval 2024', '2024-01-20', carnaval_2024_id, 'admin'),
    ('expense', 'costumes', 150.00, 'Complementos y accesorios', '2024-02-05', carnaval_2024_id, 'admin'),
    ('expense', 'costumes', 600.00, 'Trajes nuevos para Carnaval 2025', '2024-11-15', carnaval_2025_id, 'admin');
    
    -- Instrumentos y equipos
    INSERT INTO transactions (type, category, amount, description, transaction_date, created_by) VALUES
    ('expense', 'instruments', 250.00, 'Reparación de guitarra', '2024-03-10', 'admin'),
    ('expense', 'instruments', 400.00, 'Compra de bombo nuevo', '2024-05-15', 'admin'),
    ('expense', 'equipment', 180.00, 'Cables y micrófono', '2024-08-20', 'admin');
    
    -- Transporte
    INSERT INTO transactions (type, category, amount, description, transaction_date, event_id, created_by) VALUES
    ('expense', 'transport', 320.00, 'Autobús a Cádiz - Carnaval 2024', '2024-02-09', carnaval_2024_id, 'admin'),
    ('expense', 'transport', 120.00, 'Furgoneta para Festival Verano', '2024-07-20', festival_verano_id, 'admin');
    
    -- Alquiler de espacios
    INSERT INTO transactions (type, category, amount, description, transaction_date, created_by) VALUES
    ('expense', 'venue_rental', 200.00, 'Alquiler sala ensayos - enero', '2024-01-31', 'admin'),
    ('expense', 'venue_rental', 200.00, 'Alquiler sala ensayos - febrero', '2024-02-29', 'admin'),
    ('expense', 'venue_rental', 200.00, 'Alquiler sala ensayos - marzo', '2024-03-31', 'admin');
    
    -- Comida y bebidas
    INSERT INTO transactions (type, category, amount, description, transaction_date, event_id, created_by) VALUES
    ('expense', 'food_drinks', 180.00, 'Comida durante Carnaval', '2024-02-11', carnaval_2024_id, 'admin'),
    ('expense', 'food_drinks', 85.00, 'Cena post-actuación verano', '2024-07-21', festival_verano_id, 'admin'),
    ('expense', 'food_drinks', 60.00, 'Aperitivo concierto navideño', '2024-12-15', navidad_id, 'admin');
    
    -- Marketing
    INSERT INTO transactions (type, category, amount, description, transaction_date, created_by) VALUES
    ('expense', 'marketing', 120.00, 'Carteles y flyers Carnaval', '2024-01-25', 'admin'),
    ('expense', 'marketing', 80.00, 'Publicidad redes sociales', '2024-06-15', 'admin');
    
    -- Mantenimiento
    INSERT INTO transactions (type, category, amount, description, transaction_date, created_by) VALUES
    ('expense', 'maintenance', 90.00, 'Limpieza y mantenimiento trajes', '2024-04-10', 'admin'),
    ('expense', 'maintenance', 45.00, 'Afinación instrumentos', '2024-09-05', 'admin');
    
    -- Gastos administrativos
    INSERT INTO transactions (type, category, amount, description, transaction_date, created_by) VALUES
    ('expense', 'legal_admin', 60.00, 'Seguro de responsabilidad civil', '2024-01-01', 'admin'),
    ('expense', 'legal_admin', 25.00, 'Gestiones bancarias', '2024-06-30', 'admin');

END $$;

-- Generar pagos de cuotas para algunos meses
-- Enero 2024
INSERT INTO membership_payments (member_id, month, year, amount, status, paid_date)
SELECT id, 1, 2024, monthly_fee, 'paid', '2024-01-25'
FROM members WHERE name IN ('Carlos Martínez', 'Ana García', 'Luis Rodríguez', 'María Fernández');

INSERT INTO membership_payments (member_id, month, year, amount, status, paid_date)
SELECT id, 1, 2024, monthly_fee, 'paid', '2024-01-30'
FROM members WHERE name IN ('José Antonio', 'Carmen López', 'Isabel Moreno');

INSERT INTO membership_payments (member_id, month, year, amount, status)
SELECT id, 1, 2024, monthly_fee, 'overdue'
FROM members WHERE name IN ('Fernando Ruiz', 'Antonio Jiménez', 'Rocío Vargas');

-- Febrero 2024
INSERT INTO membership_payments (member_id, month, year, amount, status, paid_date)
SELECT id, 2, 2024, monthly_fee, 'paid', '2024-02-20'
FROM members WHERE name IN ('Carlos Martínez', 'Ana García', 'Luis Rodríguez', 'María Fernández', 'José Antonio');

INSERT INTO membership_payments (member_id, month, year, amount, status)
SELECT id, 2, 2024, monthly_fee, 'pending'
FROM members WHERE name IN ('Carmen López', 'Fernando Ruiz', 'Isabel Moreno', 'Antonio Jiménez');

-- Crear un presupuesto de ejemplo para Carnaval 2025
DO $$
DECLARE
    carnaval_2025_id UUID;
    budget_id UUID;
BEGIN
    SELECT id INTO carnaval_2025_id FROM events WHERE name = 'Carnaval de Cádiz 2025';
    
    INSERT INTO budgets (name, year, event_id, total_budget_income, total_budget_expenses)
    VALUES ('Presupuesto Carnaval 2025', 2025, carnaval_2025_id, 3500.00, 2800.00)
    RETURNING id INTO budget_id;
    
    -- Categorías de ingresos presupuestados
    INSERT INTO budget_categories (budget_id, category, budget_amount) VALUES
    (budget_id, 'performances', 2500.00),
    (budget_id, 'merchandise', 300.00),
    (budget_id, 'donations', 400.00),
    (budget_id, 'ticket_sales', 300.00);
    
    -- Categorías de gastos presupuestados
    INSERT INTO budget_categories (budget_id, category, budget_amount) VALUES
    (budget_id, 'costumes', 800.00),
    (budget_id, 'transport', 400.00),
    (budget_id, 'food_drinks', 250.00),
    (budget_id, 'venue_rental', 300.00),
    (budget_id, 'marketing', 150.00),
    (budget_id, 'equipment', 200.00),
    (budget_id, 'instruments', 300.00),
    (budget_id, 'other_expense', 400.00);
END $$;

-- Actualizar los valores reales de los eventos completados
UPDATE events SET 
    actual_income = (SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE event_id = events.id AND type = 'income'),
    actual_expenses = (SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE event_id = events.id AND type = 'expense')
WHERE status = 'completed';