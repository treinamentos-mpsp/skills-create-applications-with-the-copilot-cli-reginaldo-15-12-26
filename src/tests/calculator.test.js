const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
} = require('../calculator');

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

describe('modulo', () => {
  test.each([
    [5, 2, 1],
    [10, 3, 1],
    [10, 5, 0],
    [2, 5, 2],
    [0, 7, 0],
    [-5, 2, -1],
    [5, -2, 1],
  ])('%p %% %p = %p', (a, b, expected) => {
    expect(modulo(a, b)).toBe(expected);
  });

  test('módulo com decimais', () => {
    expect(modulo(5.5, 2)).toBeCloseTo(1.5);
  });

  test.each([0, -0])('lança erro ao calcular módulo por %p', (divisor) => {
    expect(() => modulo(5, divisor)).toThrow('Módulo por zero não é permitido.');
  });
});

describe('power', () => {
  test.each([
    [2, 3, 8],
    [5, 2, 25],
    [7, 1, 7],
    [9, 0, 1],
    [0, 0, 1],
    [0, 5, 0],
    [-2, 3, -8],
    [-2, 2, 4],
    [2, -2, 0.25],
  ])('%p ^ %p = %p', (base, exponent, expected) => {
    expect(power(base, exponent)).toBe(expected);
  });

  test('expoente fracionário (raiz)', () => {
    expect(power(16, 0.5)).toBe(4);
  });

  test('base negativa com expoente fracionário resulta em NaN', () => {
    expect(power(-4, 0.5)).toBeNaN();
  });

  test('resultado muito grande é Infinity', () => {
    expect(power(10, 1000)).toBe(Infinity);
  });
});

describe('squareRoot', () => {
  test.each([
    [16, 4],
    [25, 5],
    [1, 1],
    [0, 0],
    [0.25, 0.5],
  ])('√%p = %p', (n, expected) => {
    expect(squareRoot(n)).toBe(expected);
  });

  test('raiz de número não quadrado perfeito', () => {
    expect(squareRoot(2)).toBeCloseTo(1.41421356);
  });

  test.each([-1, -16, -0.5])('lança erro para número negativo %p', (n) => {
    expect(() => squareRoot(n)).toThrow(
      'Raiz quadrada de número negativo não é permitida.'
    );
  });
});
