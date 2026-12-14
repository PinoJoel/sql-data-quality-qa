-- Financial Credit System Schema (ANSI SQL / Oracle-compatible design)
CREATE TABLE customers (
  customer_id INTEGER PRIMARY KEY,
  tax_id TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ACTIVE', 'INACTIVE'))
);

CREATE TABLE accounts (
  account_id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL,
  account_type TEXT NOT NULL CHECK (account_type IN ('CHECKING', 'SAVINGS')),
  balance NUMERIC NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

CREATE TABLE loans (
  loan_id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL,
  principal NUMERIC NOT NULL,
  interest_amount NUMERIC NOT NULL,
  total_payable NUMERIC NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('APPROVED', 'ACTIVE', 'PAID', 'DENIED')),
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

CREATE TABLE transactions (
  tx_id INTEGER PRIMARY KEY,
  account_id INTEGER NOT NULL,
  tx_type TEXT NOT NULL CHECK (tx_type IN ('CREDIT', 'DEBIT')),
  amount NUMERIC NOT NULL,
  FOREIGN KEY (account_id) REFERENCES accounts(account_id)
);

-- Seed valid baseline financial data
INSERT INTO customers VALUES (1, '20-35123456-9', 'Joel Pino', 'ACTIVE');
INSERT INTO customers VALUES (2, '27-38987654-1', 'Maria Gomez', 'ACTIVE');

INSERT INTO accounts VALUES (101, 1, 'CHECKING', 1500.00);
INSERT INTO accounts VALUES (102, 1, 'SAVINGS', 5000.00);
INSERT INTO accounts VALUES (201, 2, 'CHECKING', 2200.00);

INSERT INTO transactions VALUES (1, 101, 'CREDIT', 2000.00);
INSERT INTO transactions VALUES (2, 101, 'DEBIT', 500.00);
INSERT INTO transactions VALUES (3, 102, 'CREDIT', 5000.00);
INSERT INTO transactions VALUES (4, 201, 'CREDIT', 2500.00);
INSERT INTO transactions VALUES (5, 201, 'DEBIT', 300.00);

INSERT INTO loans VALUES (501, 1, 10000.00, 1500.00, 11500.00, 'ACTIVE');
INSERT INTO loans VALUES (502, 2, 5000.00, 750.00, 5750.00, 'APPROVED');
