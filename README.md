# SQL Financial Data Quality & Integrity QA Suite

[![SQL Data Quality CI](https://github.com/PinoJoel/sql-data-quality-qa/actions/workflows/sql-qa.yml/badge.svg)](https://github.com/PinoJoel/sql-data-quality-qa/actions/workflows/sql-qa.yml)
![SQLite](https://img.shields.io/badge/SQLite%20(node%3Asqlite)-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright%20Test-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![CI/CD](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)

Suite automatizada de **QA de Bases de Datos y Calidad de Datos Financieros (SQL)** orientada a sistemas crediticios: valida conciliación de saldos contra el libro mayor de transacciones, integridad referencial, ausencia de duplicados y reglas de negocio de préstamos en cada ejecución de **GitHub Actions**.

> **Motor en CI y local:** Las pruebas se ejecutan sobre **SQLite en memoria** utilizando el módulo nativo `node:sqlite` de **Node.js 22** (sin dependencias de motores externos).

---

## 🎯 Cobertura de Validaciones SQL

| ID | Escenario | Tipo | Validación Principal |
| :--- | :--- | :--- | :--- |
| **SQL-01** | Unicidad de clientes (`tax_id`) | Integridad | `0` identificadores fiscales duplicados |
| **SQL-02** | Conciliación de saldos vs. Ledger | Regla Financiera | `accounts.balance == SUM(CREDIT - DEBIT)` por cuenta |
| **SQL-03** | Integridad referencial | Integridad | `0` cuentas ni préstamos huérfanos sin cliente válido |
| **SQL-04** | Fórmula de préstamos | Regla Crediticia | `total_payable == principal + interest_amount` y montos positivos |
| **SQL-05** | Consistencia de transacciones | Calidad de Datos | `0` transacciones con montos `<= 0` |

---

## 🗂️ Arquitectura del Proyecto

```text
sql-data-quality-qa/
├── .github/workflows/
│   └── sql-qa.yml             # Pipeline CI/CD en GitHub Actions + reporte HTML
├── sql/
│   └── schema_and_seed.sql    # Esquema relacional financiero y seed (SQLite en memoria)
├── tests/
│   └── data-quality.spec.js   # Suite de validaciones SQL automatizadas
├── playwright.config.js
└── package.json
```

---

## 🚀 Cómo ejecutar localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/PinoJoel/sql-data-quality-qa.git
cd sql-data-quality-qa

# 2. Instalar dependencias (requiere Node.js 22+)
npm install

# 3. Ejecutar la suite SQL QA
npm test

# 4. Ver reporte HTML
npm run report
```

---

👨‍💻 **Autor:** [Joel Pino](https://www.linkedin.com/in/pinojoe/) — QA Automation Engineer & SDET
