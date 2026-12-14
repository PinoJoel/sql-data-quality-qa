const { test, expect } = require('@playwright/test');
const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');

let db;

test.beforeAll(() => {
  db = new DatabaseSync(':memory:');
  const sql = fs.readFileSync(path.join(__dirname, '..', 'sql', 'schema_and_seed.sql'), 'utf-8');
  db.exec(sql);
});

test.afterAll(() => {
  if (db) db.close();
});

test.describe('SQL Financial Data Quality & Integrity Suite', () => {
  test('SQL-01 - Should have zero duplicate customer tax IDs', () => {
    const rows = db.prepare(`
      SELECT tax_id, COUNT(*) AS cnt
      FROM customers
      GROUP BY tax_id
      HAVING COUNT(*) > 1
    `).all();
    expect(rows).toHaveLength(0);
  });

  test('SQL-02 - Should reconcile every account balance against transaction ledger', () => {
    const mismatches = db.prepare(`
      SELECT a.account_id,
             a.balance AS stored_balance,
             COALESCE(SUM(CASE WHEN t.tx_type = 'CREDIT' THEN t.amount ELSE -t.amount END), 0) AS ledger_balance
      FROM accounts a
      LEFT JOIN transactions t ON t.account_id = a.account_id
      GROUP BY a.account_id, a.balance
      HAVING ABS(a.balance - ledger_balance) > 0.001
    `).all();
    expect(mismatches).toHaveLength(0);
  });

  test('SQL-03 - Should ensure zero orphan accounts or loans without a valid customer', () => {
    const orphanAccounts = db.prepare(`
      SELECT a.account_id
      FROM accounts a
      LEFT JOIN customers c ON c.customer_id = a.customer_id
      WHERE c.customer_id IS NULL
    `).all();
    const orphanLoans = db.prepare(`
      SELECT l.loan_id
      FROM loans l
      LEFT JOIN customers c ON c.customer_id = l.customer_id
      WHERE c.customer_id IS NULL
    `).all();

    expect(orphanAccounts).toHaveLength(0);
    expect(orphanLoans).toHaveLength(0);
  });

  test('SQL-04 - Should validate loan total_payable equals principal + interest_amount', () => {
    const invalidLoans = db.prepare(`
      SELECT loan_id, principal, interest_amount, total_payable
      FROM loans
      WHERE ABS((principal + interest_amount) - total_payable) > 0.001
         OR principal <= 0
         OR interest_amount < 0
    `).all();
    expect(invalidLoans).toHaveLength(0);
  });

  test('SQL-05 - Should reject negative or zero transaction amounts', () => {
    const invalidTx = db.prepare(`
      SELECT tx_id, amount
      FROM transactions
      WHERE amount <= 0
    `).all();
    expect(invalidTx).toHaveLength(0);
  });
});
