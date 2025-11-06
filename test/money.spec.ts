import { addMoney, createMoney, fromMajor, subtractMoney, toMajor } from "../src/common/models/money";

describe("Money value object", () => {
  it("should create money with valid inputs", () => {
    const money = createMoney(1000, "VND");
    expect(money.amountMinor).toBe(1000);
    expect(money.currency).toBe("VND");
  });

  it("should convert from major to minor with default factor", () => {
    const money = fromMajor(12.5, "VND");
    expect(money.amountMinor).toBe(1250);
    expect(money.currency).toBe("VND");
  });

  it("should convert to major with default factor", () => {
    const money = createMoney(1250, "VND");
    expect(toMajor(money)).toBe(12.5);
  });

  it("should add money with same currency", () => {
    const a = createMoney(100, "VND");
    const b = createMoney(250, "VND");
    const c = addMoney(a, b);
    expect(c.amountMinor).toBe(350);
    expect(c.currency).toBe("VND");
  });

  it("should subtract money with same currency", () => {
    const a = createMoney(300, "VND");
    const b = createMoney(100, "VND");
    const c = subtractMoney(a, b);
    expect(c.amountMinor).toBe(200);
  });

  it("should throw when subtracting to negative", () => {
    const a = createMoney(50, "VND");
    const b = createMoney(100, "VND");
    expect(() => subtractMoney(a, b)).toThrow();
  });
});


