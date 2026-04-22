-- Takaful Insurance System Schema

-- Users Table (for staff and participants)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    role VARCHAR(20) DEFAULT 'participant' CHECK (role IN ('admin', 'underwriter', 'claims_officer', 'agent', 'participant')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Participants Table
CREATE TABLE IF NOT EXISTS participants (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    participant_type VARCHAR(20) DEFAULT 'individual' CHECK (participant_type IN ('individual', 'corporate')),
    address TEXT,
    phone VARCHAR(20),
    id_number VARCHAR(50) UNIQUE, -- National ID or Passport
    business_reg_number VARCHAR(50), -- For corporate
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insurance Products
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL, -- Motor, Medical, Marine, Property
    description TEXT,
    base_contribution DECIMAL(15, 2) DEFAULT 0.00,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Policies (Takaful Certificates)
CREATE TABLE IF NOT EXISTS policies (
    id SERIAL PRIMARY KEY,
    policy_number VARCHAR(50) UNIQUE NOT NULL,
    participant_id INTEGER REFERENCES participants(id),
    product_id INTEGER REFERENCES products(id),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'expired', 'cancelled', 'pending_renewal')),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_contribution DECIMAL(15, 2) NOT NULL,
    wakala_fee DECIMAL(15, 2) NOT NULL,
    tabarru_contribution DECIMAL(15, 2) NOT NULL,
    sum_insured DECIMAL(15, 2) NOT NULL,
    asset_details JSONB, -- Vehicle details, property details, etc.
    barcode_data TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Claims
CREATE TABLE IF NOT EXISTS claims (
    id SERIAL PRIMARY KEY,
    claim_number VARCHAR(50) UNIQUE NOT NULL,
    policy_id INTEGER REFERENCES policies(id),
    claimant_id INTEGER REFERENCES participants(id),
    incident_date DATE NOT NULL,
    report_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    description TEXT,
    estimated_amount DECIMAL(15, 2) NOT NULL,
    approved_amount DECIMAL(15, 2) DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'registered' CHECK (status IN ('registered', 'investigating', 'approved', 'rejected', 'settled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Financial Transactions (Double Entry)
CREATE TABLE IF NOT EXISTS ledger_accounts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    type VARCHAR(20) CHECK (type IN ('asset', 'liability', 'equity', 'income', 'expense'))
);

CREATE TABLE IF NOT EXISTS journal_entries (
    id SERIAL PRIMARY KEY,
    entry_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    description TEXT,
    reference_id VARCHAR(50), -- policy_id or claim_id
    reference_type VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS journal_items (
    id SERIAL PRIMARY KEY,
    journal_entry_id INTEGER REFERENCES journal_entries(id),
    account_id INTEGER REFERENCES ledger_accounts(id),
    debit DECIMAL(15, 2) DEFAULT 0.00,
    credit DECIMAL(15, 2) DEFAULT 0.00
);

-- CRM: Interactions
CREATE TABLE IF NOT EXISTS interactions (
    id SERIAL PRIMARY KEY,
    participant_id INTEGER REFERENCES participants(id),
    user_id INTEGER REFERENCES users(id), -- Staff who handled it
    type VARCHAR(20) CHECK (type IN ('call', 'email', 'meeting', 'system')),
    notes TEXT,
    follow_up_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Vehicle Verification (Helper for Plate scanning)
CREATE TABLE IF NOT EXISTS vehicle_registry (
    id SERIAL PRIMARY KEY,
    plate_number VARCHAR(20) UNIQUE NOT NULL,
    policy_id INTEGER REFERENCES policies(id),
    owner_name VARCHAR(100),
    is_insured BOOLEAN DEFAULT FALSE,
    expiry_date DATE
);

-- Seed Ledger Accounts for Takaful
INSERT INTO ledger_accounts (name, code, type) VALUES
('Cash/Bank', '1000', 'asset'),
('Participants Account Receivable', '1100', 'asset'),
('Tabarru Fund (Participants Fund)', '3000', 'liability'),
('Wakala Fee Income', '4000', 'income'),
('Claims Paid Expense', '5000', 'expense');
