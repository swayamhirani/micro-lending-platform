export const calculateEMI = (principal, annualInterestRate, durationMonths) => {
  if (annualInterestRate === 0) {
    return Number((principal / durationMonths).toFixed(2));
  }
  
  const r = annualInterestRate / 12 / 100;
  const n = durationMonths;
  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  
  return Number(emi.toFixed(2));
};

export const generateAmortizationSchedule = (principal, annualInterestRate, durationMonths, startDate = new Date()) => {
  const schedule = [];
  let remainingBalance = principal;
  const emiAmount = calculateEMI(principal, annualInterestRate, durationMonths);
  const r = annualInterestRate / 12 / 100;
  
  for (let i = 1; i <= durationMonths; i++) {
    const interestAmount = Number((remainingBalance * r).toFixed(2));
    let principalAmount = Number((emiAmount - interestAmount).toFixed(2));
    
    // Adjust last installment for rounding differences
    if (i === durationMonths) {
      principalAmount = remainingBalance;
      remainingBalance = 0;
    } else {
      remainingBalance = Number((remainingBalance - principalAmount).toFixed(2));
    }
    
    const dueDate = new Date(startDate);
    dueDate.setMonth(dueDate.getMonth() + i);
    
    schedule.push({
      installmentNumber: i,
      dueDate,
      emiAmount: i === durationMonths ? Number((principalAmount + interestAmount).toFixed(2)) : emiAmount,
      principalAmount,
      interestAmount,
      remainingBalance
    });
  }
  
  return schedule;
};

export const calculateTotalRepayment = (emi, durationMonths) => {
  return Number((emi * durationMonths).toFixed(2));
};

export const calculateTotalInterest = (totalRepayment, principal) => {
  return Number((totalRepayment - principal).toFixed(2));
};

export const calculateExpectedReturn = (investmentAmount, interestRate, durationMonths) => {
  const totalReturn = investmentAmount * (1 + (interestRate / 100) * (durationMonths / 12));
  return Number(totalReturn.toFixed(2));
};
