export interface RoiInput {
  /** Warehouse footprint in square feet. */
  sqft: number;
  /** Daily order volume (orders picked / day). */
  orders: number;
}

export interface RoiResult {
  /** Estimated autonomous fleet size required for the facility. */
  robots: number;
  /** Estimated capital outlay for the fleet. */
  upfrontCost: number;
  /** Annual labor cost avoided. */
  laborSavings: number;
  /** Annual savings from reduced mis-picks / damage. */
  errorSavings: number;
  /** Total estimated annual savings. */
  annualSavings: number;
  /** Estimated payback period in months. */
  paybackMonths: number;
  /** Fraction of the upfront cost recovered within year one. */
  yearOneRecovery: number;
}

// Industry-average planning assumptions (documented so the estimate is
// transparent and tunable by the sales team).
const ROBOT_CAPEX = 46_000; // blended cost per AMR, fully loaded
const LABOR_SAVINGS_PER_ROBOT = 71_000; // labor displaced per robot-year
const ERROR_COST_PER_ORDER = 1.35; // cost of a mis-picked / damaged order
const ERROR_REDUCTION_RATE = 0.72; // edge-vision accuracy improvement
const OPERATING_DAYS = 365;

export function computeRoi(sqft: number, orders: number): RoiResult {
  // One robot covers roughly 1,500 sq ft of pickable floor and processes
  // roughly 240 orders/day across a multi-shift operation.
  const robots = Math.max(4, Math.ceil(sqft / 1500 + orders / 240));

  const laborSavings = robots * LABOR_SAVINGS_PER_ROBOT;
  const errorSavings =
    orders * OPERATING_DAYS * ERROR_COST_PER_ORDER * ERROR_REDUCTION_RATE;
  const annualSavings = laborSavings + errorSavings;
  const upfrontCost = robots * ROBOT_CAPEX;
  const paybackMonths =
    annualSavings > 0 ? Math.round((upfrontCost / annualSavings) * 12) : 0;
  const yearOneRecovery = upfrontCost > 0 ? annualSavings / upfrontCost : 0;

  return {
    robots,
    upfrontCost,
    laborSavings,
    errorSavings,
    annualSavings,
    paybackMonths,
    yearOneRecovery,
  };
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const integerFormatter = new Intl.NumberFormat("en-US");

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatInteger(value: number): string {
  return integerFormatter.format(value);
}
