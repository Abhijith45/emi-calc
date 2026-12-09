export function validateEmiInputs({ amount, rate, tenure, tenureUnit = "years" }) {
  const errors = {};
  const principal = Number(amount);
  const annualRate = Number(rate);
  const duration = Number(tenure);

  if (amount === "" || Number.isNaN(principal) || principal <= 0) {
    errors.amount = "Enter a loan amount greater than 0.";
  }

  if (rate === "" || Number.isNaN(annualRate) || annualRate < 0 || annualRate > 50) {
    errors.rate = "Enter an interest rate between 0% and 50%.";
  }

  if (tenure === "" || Number.isNaN(duration)) {
    errors.tenure = "Enter a valid loan tenure.";
  } else if (tenureUnit === "years") {
    if (duration <= 0 || duration > 40 || Math.round(duration * 12) < 1) {
      errors.tenure = "Enter a tenure up to 40 years (at least 1 month).";
    }
  } else if (!Number.isInteger(duration) || duration < 1 || duration > 480) {
    errors.tenure = "Enter a whole number between 1 and 480 months.";
  }

  return errors;
}

export function calculateEmi({ amount, rate, tenure, tenureUnit = "years" }) {
  const principal = Number(amount);
  const annualRate = Number(rate);
  const months = tenureUnit === "years" ? Math.round(Number(tenure) * 12) : Number(tenure);

  let monthlyEmi;
  if (annualRate === 0) {
    monthlyEmi = principal / months;
  } else {
    const monthlyRate = annualRate / 12 / 100;
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = monthlyEmi * months;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEmi,
    totalInterest,
  };
}

export function formatCurrency(value, locale = "en-IN", currency = "INR") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}
