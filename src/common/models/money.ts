export type CurrencyCode = string;

export interface Money {
  amountMinor: number;
  currency: CurrencyCode;
}

export const DEFAULT_CURRENCY: CurrencyCode = "VND";

export function createMoney(amountMinor: number, currency: CurrencyCode = DEFAULT_CURRENCY): Money {
  if (!Number.isInteger(amountMinor) || amountMinor < 0) {
    throw new Error("amountMinor must be a non-negative integer");
  }
  if (!isValidCurrency(currency)) {
    throw new Error("currency must be a 3-letter ISO 4217 code");
  }
  return { amountMinor, currency };
}

export function fromMajor(amountMajor: number, currency: CurrencyCode = DEFAULT_CURRENCY, minorPerMajor: number = 100): Money {
  if (!Number.isFinite(amountMajor) || amountMajor < 0) {
    throw new Error("amountMajor must be a non-negative finite number");
  }
  const factor: number = getMinorFactor(minorPerMajor);
  const amountMinor: number = Math.round(amountMajor * factor);
  return createMoney(amountMinor, currency);
}

export function toMajor(money: Money, minorPerMajor: number = 100): number {
  const factor: number = getMinorFactor(minorPerMajor);
  return money.amountMinor / factor;
}

export function addMoney(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  return createMoney(a.amountMinor + b.amountMinor, a.currency);
}

export function subtractMoney(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  if (a.amountMinor < b.amountMinor) {
    throw new Error("Resulting amount cannot be negative");
  }
  return createMoney(a.amountMinor - b.amountMinor, a.currency);
}

export function isValidCurrency(code: string): boolean {
  return typeof code === "string" && code.length === 3 && /^[A-Z]{3}$/.test(code);
}

function assertSameCurrency(a: Money, b: Money): void {
  if (a.currency !== b.currency) {
    throw new Error("Money currency mismatch");
  }
}

function getMinorFactor(minorPerMajor: number): number {
  if (!Number.isInteger(minorPerMajor) || minorPerMajor <= 0) {
    throw new Error("minorPerMajor must be a positive integer");
  }
  return minorPerMajor;
}


