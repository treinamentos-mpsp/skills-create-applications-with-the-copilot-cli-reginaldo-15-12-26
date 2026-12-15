const { add, subtract, multiply, divide } = require('../calculator');

describe('add', () => {
  test.each([
    [2, 3, 5],
    [10, -4, 6],
    [-2, -3, -5],
    [5, -8, -3],
    [7, 0, 7],
    [0, 0, 0],
    [1e15, 1e15, 2e15],
  ])('adiciona %p + %p', (a, b, expected) => {
    expect(add(a, b)).toBe(expected);
  });

  test('soma decimais com precisão', () => {
    expect(add(0.5, 0.25)).toBeCloseTo(0.75);
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe('subtract', () => {
  test.each([
    [10, 4, 6],
    [3, 5, -2],
    [5, -3, 8],
    [9, 0, 9],
    [0, 9, -9],
    [4.5, 4.5, 0],
  ])('subtrai %p - %p', (a, b, expected) => {
    expect(subtract(a, b)).toBe(expected);
  });

  test('subtrai números decimais com precisão', () => {
    expect(subtract(1.5, 0.25)).toBeCloseTo(1.25);
  });
});

describe('multiply', () => {
  test.each([
    [45, 2, 90],
    [123, 0, 0],
    [0, 123, 0],
    [8, 1, 8],
    [-4, -3, 12],
    [-4, 3, -12],
    [4, -3, -12],
  ])('multiplica %p * %p', (a, b, expected) => {
    expect(multiply(a, b)).toBe(expected);
  });

  test('multiplica números decimais com precisão', () => {
    expect(multiply(0.5, 0.5)).toBeCloseTo(0.25);
  });
});

describe('divide', () => {
  test.each([
    [20, 5, 4],
    [1, 4, 0.25],
    [-10, 2, -5],
    [-10, -2, 5],
    [10, -2, -5],
    [0, 5, 0],
    [7, 1, 7],
    [7, -1, -7],
  ])('divide %p / %p', (a, b, expected) => {
    expect(divide(a, b)).toBe(expected);
  });

  test('divide decimais com precisão', () => {
    expect(divide(0.75, 0.25)).toBeCloseTo(3);
  });

  test.each([0, -0])('lança erro ao dividir por %p', (divisor) => {
    expect(() => divide(10, divisor)).toThrow('Divisão por zero não é permitida.');
  });

  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero não é permitida.');
  });
});
