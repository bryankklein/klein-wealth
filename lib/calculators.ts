// The math and wording behind the calculators on /insights. Everything runs in
// the visitor's browser; nothing they type is sent or stored.

export type CalculatorField = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number | "any";
};

export type CalculatorResult = {
  label: string;
  value: string;
  description: string;
  detail: string;
  bars?: { label: string; amount: number }[];
};

export type Calculator = {
  title: string;
  description: string;
  fields: CalculatorField[];
  note: string;
  links?: { label: string; href: string }[];
  // Inputs arrive in the same order as `fields`.
  calculate: (inputs: number[]) => CalculatorResult;
};

export const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

const dollars = (label: string, value: number): CalculatorField => ({
  label,
  value,
  min: 0,
  max: 100_000_000,
  step: "any",
});
const years = (label: string, value: number, min = 0): CalculatorField => ({
  label,
  value,
  min,
  max: 80,
  step: 1,
});
const percent = (
  label: string,
  value: number,
  min = -20,
  max = 20,
): CalculatorField => ({ label, value, min, max, step: "any" });

const monthlyRate = (annualPercent: number) =>
  Math.pow(1 + annualPercent / 100, 1 / 12) - 1;

// Value after `yrs` years of a starting balance plus month-end deposits.
export function futureValue(
  balance: number,
  monthly: number,
  annualPercent: number,
  yrs: number,
) {
  const r = monthlyRate(annualPercent);
  const n = yrs * 12;
  const growthOfDeposits =
    Math.abs(r) < 1e-10 ? n : Math.expm1(n * Math.log1p(r)) / r;
  return balance * Math.pow(1 + r, n) + monthly * growthOfDeposits;
}

// Savings needed today to pay `monthly` at each month-end for `yrs` years.
export function presentValueOfPayments(
  monthly: number,
  annualPercent: number,
  yrs: number,
) {
  const r = monthlyRate(annualPercent);
  const n = yrs * 12;
  return (
    monthly * (Math.abs(r) < 1e-10 ? n : -Math.expm1(-n * Math.log1p(r)) / r)
  );
}

// Annual return after inflation, in percent.
const realReturn = (annualPercent: number, inflationPercent: number) =>
  ((1 + annualPercent / 100) / (1 + inflationPercent / 100) - 1) * 100;

const MAX_MONTHS = 1200;

export const calculators: Calculator[] = [
  {
    title: "How long will my savings last?",
    description:
      "Estimate how long your retirement nest egg could support monthly withdrawals.",
    fields: [
      dollars("Retirement savings ($)", 1_000_000),
      dollars("Starting monthly withdrawal ($)", 4500),
      percent("Annual return (%)", 4),
      percent("Annual withdrawal inflation (%)", 2.5, 0, 15),
    ],
    note: "Withdrawals occur monthly after growth and rise with inflation. Returns are constant, not simulated market outcomes; taxes and fees are not modeled.",
    calculate: ([savings, startingWithdrawal, annualReturn, inflation]) => {
      const label = "Projected duration";
      if (startingWithdrawal === 0) {
        return {
          label,
          value: "No withdrawals",
          description: "The illustration assumes you do not withdraw funds.",
          detail: "",
        };
      }
      const growth = 1 + monthlyRate(annualReturn);
      const raise = 1 + monthlyRate(inflation);
      let balance = savings;
      let withdrawal = startingWithdrawal;
      let months = 0;
      while (months < MAX_MONTHS && balance * growth >= withdrawal) {
        balance = balance * growth - withdrawal;
        withdrawal *= raise;
        months++;
      }
      const description =
        "Full monthly withdrawals supported in this constant-return scenario.";
      if (months === MAX_MONTHS) {
        return {
          label,
          value: "100+ years",
          description,
          detail:
            "Savings had not run out after 100 years, the longest period modeled.",
        };
      }
      return {
        label,
        value: `${Math.floor(months / 12)} years, ${months % 12} months`,
        description,
        detail: `About ${money(balance)} would be left after the last full withdrawal, not enough to cover the next one of ${money(withdrawal)}.`,
      };
    },
  },
  {
    title: "401(k) savings calculator",
    description:
      "See how contributions and employer matching may grow over time.",
    fields: [
      dollars("Current 401(k) balance ($)", 150_000),
      dollars("Monthly employee contribution ($)", 1000),
      dollars("Monthly employer contribution ($)", 400),
      years("Years until retirement", 20),
      percent("Annual return (%)", 6),
    ],
    note: "Assumes monthly contributions at month-end and constant effective annual return. Verify contribution limits and employer matching rules.",
    calculate: ([balance, employee, employer, yrs, annualReturn]) => {
      const value = futureValue(
        balance,
        employee + employer,
        annualReturn,
        yrs,
      );
      const paidIn = balance + (employee + employer) * 12 * yrs;
      return {
        label: "Projected 401(k) balance",
        value: money(value),
        description: `Nominal account value after ${yrs} years, before any withdrawal tax.`,
        detail: `Starting balance and contributions: ${money(paidIn)}. Investment change: ${money(value - paidIn)}.`,
      };
    },
  },
  {
    title: "Retirement planning",
    description:
      "Compare your projected savings with an estimated retirement spending target.",
    fields: [
      dollars("Current savings ($)", 500_000),
      dollars("Monthly savings ($)", 2000),
      years("Years until retirement", 15),
      dollars("Monthly spending gap today ($)", 4500),
      years("Years in retirement", 30),
      percent("Annual pre-retirement return (%)", 6),
      percent("Annual retirement return (%)", 4),
      percent("Annual inflation (%)", 2.5, 0, 15),
    ],
    note: "Spending gap means expenses not covered by other income, including any taxes you wish to allow for. Target funds inflation-adjusted withdrawals for the selected duration at a constant real return. No market variability.",
    calculate: ([
      savings,
      monthlySavings,
      yrsToRetire,
      gapToday,
      yrsRetired,
      returnBefore,
      returnDuring,
      inflation,
    ]) => {
      const projected = futureValue(
        savings,
        monthlySavings,
        returnBefore,
        yrsToRetire,
      );
      const gapAtRetirement =
        gapToday * Math.pow(1 + inflation / 100, yrsToRetire);
      const target = presentValueOfPayments(
        gapAtRetirement,
        realReturn(returnDuring, inflation),
        yrsRetired,
      );
      return {
        label: "Projected savings",
        value: money(projected),
        description: `Estimated target at retirement: ${money(target)}.`,
        detail:
          projected >= target
            ? `Illustrated surplus: ${money(projected - target)}.`
            : `Illustrated savings gap: ${money(target - projected)}.`,
        bars: [
          { label: "Projected savings", amount: projected },
          { label: "Estimated target", amount: target },
        ],
      };
    },
  },
  {
    title: "Traditional vs. Roth 401(k)",
    description:
      "Compare estimated after-tax retirement balances using the same current take-home cost.",
    fields: [
      dollars("Monthly pre-tax amount available ($)", 1000),
      years("Years invested", 20),
      percent("Annual return (%)", 6),
      percent("Current marginal tax rate (%)", 24, 0, 60),
      percent("Retirement marginal tax rate (%)", 22, 0, 60),
    ],
    note: "Simplified comparison of pre-tax and after-tax contributions; assumes qualified Roth withdrawals and constant marginal tax rates. Excludes existing balances, match, limits and other tax effects.",
    links: [
      {
        label: "IRS Roth account information",
        href: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-designated-roth-account",
      },
    ],
    calculate: ([monthly, yrs, annualReturn, taxNow, taxLater]) => {
      const traditional =
        futureValue(0, monthly, annualReturn, yrs) * (1 - taxLater / 100);
      const roth = futureValue(
        0,
        monthly * (1 - taxNow / 100),
        annualReturn,
        yrs,
      );
      return {
        label: "Traditional | Roth",
        value: `${money(traditional)} | ${money(roth)}`,
        description:
          "Estimated after-tax balances with an equal current after-tax cost.",
        detail: `Difference: ${money(Math.abs(traditional - roth))} in this scenario.`,
        bars: [
          { label: "Traditional", amount: traditional },
          { label: "Roth", amount: roth },
        ],
      };
    },
  },
  {
    title: "Retirement income estimator",
    description:
      "Estimate monthly income that savings could support over a selected retirement period.",
    fields: [
      dollars("Retirement savings ($)", 1_000_000),
      years("Years to support income", 30, 1),
      percent("Annual retirement return (%)", 4),
      percent("Annual inflation (%)", 2.5, 0, 15),
      dollars("Other monthly retirement income ($)", 2500),
    ],
    note: "Savings withdrawal is expressed in starting retirement dollars and rises with inflation. Other income is added at its starting level only. Taxes, fees, unexpected spending and market variation are excluded.",
    calculate: ([savings, yrs, annualReturn, inflation, otherIncome]) => {
      const withdrawal =
        savings /
        presentValueOfPayments(1, realReturn(annualReturn, inflation), yrs);
      return {
        label: "Illustrated monthly income",
        value: money(withdrawal + otherIncome),
        description: `Initial monthly withdrawal from savings: ${money(withdrawal)}.`,
        detail: `Other monthly income entered: ${money(otherIncome)}. Savings are modeled to reach zero at the end of the period.`,
      };
    },
  },
  {
    title: "Spend or invest in an IRA?",
    description:
      "Explore the potential future value of investing money instead of spending it today.",
    fields: [
      dollars("Amount available now ($)", 5000),
      years("Years invested", 20),
      percent("Annual return (%)", 6),
      percent("Annual inflation (%)", 2.5, 0, 15),
    ],
    note: "Assumes a one-time eligible contribution and growth inside an IRA. This is before any applicable withdrawal tax or penalty. Eligibility, contribution limits, deductibility and Roth qualification depend on your situation.",
    calculate: ([amount, yrs, annualReturn, inflation]) => {
      const value = futureValue(amount, 0, annualReturn, yrs);
      return {
        label: "Illustrated future account value",
        value: money(value),
        description: `Value in today’s purchasing power: ${money(value / Math.pow(1 + inflation / 100, yrs))}.`,
        detail: `Amount available to spend today: ${money(amount)}.`,
      };
    },
  },
  {
    title: "Social Security benefit estimator",
    description:
      "Compare estimated monthly benefits at different claiming ages using your SSA full retirement age estimate.",
    fields: [
      dollars("SSA monthly benefit at full retirement age ($)", 2500),
      { label: "Birth year", value: 1965, min: 1943, max: 2010, step: 1 },
      { label: "Claiming age (years)", value: 67, min: 62, max: 70, step: 1 },
      { label: "Additional months", value: 0, min: 0, max: 11, step: 1 },
    ],
    note: "For workers born in 1943 or later, using SSA age-based adjustments. Enter your own full-retirement-age benefit estimate, not earnings. Excludes COLAs, future earnings changes, Medicare, taxation, spousal and survivor benefits.",
    links: [
      {
        label: "Get your personal SSA estimate",
        href: "https://www.ssa.gov/myaccount/",
      },
      {
        label: "SSA age rules",
        href: "https://www.ssa.gov/benefits/retirement/planner/agereduction.html",
      },
    ],
    calculate: ([benefit, birthYear, claimAge, claimMonths]) => {
      // Full retirement age in months: 66 for 1943-1954, 67 for 1960 on,
      // rising two months per birth year in between.
      const fullAge =
        birthYear <= 1954
          ? 792
          : birthYear >= 1960
            ? 804
            : 792 + 2 * (birthYear - 1954);
      const claim = claimAge * 12 + claimMonths;
      if (claim > 840) {
        throw new Error("Choose a claiming age of 70 or earlier.");
      }
      const late = claim - fullAge;
      // Late: +8% a year. Early: -5/9% a month for 36 months, then -5/12%.
      const factor =
        late >= 0
          ? 1 + (late * 0.08) / 12
          : 1 -
            (Math.min(-late, 36) * 5) / 900 -
            (Math.max(0, -late - 36) * 5) / 1200;
      const extraMonths = fullAge % 12;
      return {
        label: "Estimated monthly benefit",
        value: money(benefit * factor),
        description: `Compared with ${money(benefit)} at full retirement age (age ${Math.floor(fullAge / 12)}${extraMonths ? ` and ${extraMonths} months` : ""}).`,
        detail: `Estimated annual benefit: ${money(benefit * factor * 12)}.`,
        bars: [
          { label: "Full retirement age", amount: benefit },
          { label: "Selected claiming age", amount: benefit * factor },
        ],
      };
    },
  },
];
