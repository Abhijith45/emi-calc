# Loan EMI Calculator (React + Web Component)

A lightweight loan EMI calculator built with React and exposed as a Shadow DOM `<emi-calculator>` Custom Element.

## Features
- **Inputs:** Loan amount, annual interest rate (%), and tenure (switchable between Years and Months, with automatic unit conversion and decimal year support).
- **Validation:** Submit-time validation with inline error feedback for empty, non-numeric, or out-of-range values.
- **Outputs:** Monthly EMI and Total Interest.
- **Edge Cases Handled:** Supports `0%` interest loans without division-by-zero errors.
- **Encapsulated:** Renders inside an open Shadow DOM root (`<emi-calculator currency="INR" locale="en-IN"></emi-calculator>`) and can also be imported directly as `<EmiCalculator />`.

## EMI Formula
`EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]`
- `P`: Principal loan amount
- `r`: Monthly interest rate (`annualRate / 12 / 100`)
- `n`: Loan tenure in months
- For `0%` interest: `EMI = P / n`

## Run Locally
```bash
npm install
npm run dev
```

## Test & Build
```bash
npm test
npm run lint
npm run build
```
