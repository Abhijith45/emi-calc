import { useId, useState } from "react";
import { calculateEmi, formatCurrency, validateEmiInputs } from "../utils/emi";
import "./EmiCalculator.css";

export default function EmiCalculator({
  currency = "INR",
  locale = "en-IN",
  defaultAmount = "",
  defaultRate = "",
  defaultTenure = "",
}) {
  const id = useId();
  const [amount, setAmount] = useState(defaultAmount);
  const [rate, setRate] = useState(defaultRate);
  const [tenure, setTenure] = useState(defaultTenure);
  const [tenureUnit, setTenureUnit] = useState("years");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const clearField = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (result) {
      setResult(null);
    }
  };

  const handleTenureUnitChange = (nextUnit) => {
    if (nextUnit === tenureUnit) return;

    const value = Number(tenure);
    if (tenure !== "" && !Number.isNaN(value) && value > 0) {
      if (nextUnit === "months") {
        setTenure(String(Math.round(value * 12)));
      } else {
        setTenure(String(Number((value / 12).toFixed(2))));
      }
    }

    setTenureUnit(nextUnit);
    clearField("tenure");
  };

  const getTenureHint = () => {
    const value = Number(tenure);
    if (tenure === "" || Number.isNaN(value) || value <= 0) return null;

    if (tenureUnit === "years") {
      const months = Math.round(value * 12);
      if (months < 1) return null;
      return `= ${months} ${months === 1 ? "month" : "months"}`;
    }

    const totalMonths = Math.round(value);
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    if (years === 0) {
      return `= ${months} ${months === 1 ? "month" : "months"}`;
    }
    if (months === 0) {
      return `= ${years} ${years === 1 ? "year" : "years"}`;
    }
    return `= ${years} ${years === 1 ? "year" : "years"} ${months} ${months === 1 ? "month" : "months"}`;
  };

  const tenureHint = getTenureHint();

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validateEmiInputs({ amount, rate, tenure, tenureUnit });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setResult(null);
      return;
    }

    setResult(calculateEmi({ amount, rate, tenure, tenureUnit }));
  };

  const handleReset = () => {
    setAmount(defaultAmount);
    setRate(defaultRate);
    setTenure(defaultTenure);
    setTenureUnit("years");
    setErrors({});
    setResult(null);
  };

  const amountId = `${id}-amount`;
  const rateId = `${id}-rate`;
  const tenureId = `${id}-tenure`;

  return (
    <section className="emi-card">
      <div className="emi-header">
        <button type="button" className="emi-reset-btn" onClick={handleReset}>
          Reset
        </button>
      </div>

      <form className="emi-form" onSubmit={handleSubmit} noValidate>
        <div className="emi-field">
          <label htmlFor={amountId}>Loan Amount ({currency})</label>
          <input
            id={amountId}
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              clearField("amount");
            }}
            aria-invalid={Boolean(errors.amount)}
            placeholder="500000"
          />
          {errors.amount && (
            <p className="emi-error" role="alert">
              {errors.amount}
            </p>
          )}
        </div>

        <div className="emi-field">
          <label htmlFor={rateId}>Annual Interest Rate (%)</label>
          <input
            id={rateId}
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => {
              setRate(e.target.value);
              clearField("rate");
            }}
            aria-invalid={Boolean(errors.rate)}
            placeholder="8.5"
          />
          {errors.rate && (
            <p className="emi-error" role="alert">
              {errors.rate}
            </p>
          )}
        </div>

        <div className="emi-field">
          <div className="emi-label-row">
            <label htmlFor={tenureId}>Loan Tenure</label>
            <select
              aria-label="Tenure unit"
              value={tenureUnit}
              onChange={(e) => handleTenureUnitChange(e.target.value)}
              className="emi-unit-select"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
          <input
            id={tenureId}
            type="number"
            step={tenureUnit === "years" ? "any" : "1"}
            value={tenure}
            onChange={(e) => {
              setTenure(e.target.value);
              clearField("tenure");
            }}
            aria-invalid={Boolean(errors.tenure)}
            placeholder={tenureUnit === "years" ? "5" : "60"}
          />
          {tenureHint && <p className="emi-hint">{tenureHint}</p>}
          {errors.tenure && (
            <p className="emi-error" role="alert">
              {errors.tenure}
            </p>
          )}
        </div>

        <button type="submit" className="emi-submit-btn">
          Submit
        </button>
      </form>

      {result && (
        <div className="emi-results" aria-live="polite">
          <div className="emi-result-row">
            <span>Monthly EMI</span>
            <strong>{formatCurrency(result.monthlyEmi, locale, currency)}</strong>
          </div>
          <div className="emi-result-row">
            <span>Total Interest</span>
            <strong>{formatCurrency(result.totalInterest, locale, currency)}</strong>
          </div>
        </div>
      )}
    </section>
  );
}
