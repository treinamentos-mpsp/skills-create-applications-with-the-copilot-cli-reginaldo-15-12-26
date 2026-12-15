#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 *
 * Operações suportadas:
 *   add       - adição (addition)             (a + b)
 *   subtract  - subtração (subtraction)       (a - b)
 *   multiply  - multiplicação (multiplication) (a * b)
 *   divide    - divisão (division)            (a / b), erro se b for zero
 *   modulo    - resto da divisão (modulo)     (a % b), erro se b for zero
 *   power     - potenciação (exponentiation)  (base ** expoente)
 *   sqrt      - raiz quadrada (square root)   (√n, um único operando), erro se n < 0
 *
 * Exemplos:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 3   # 2
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js power 2 8      # 256
 *   node src/calculator.js sqrt 16        # 4
 */

// Adição (addition)
function add(a, b) {
  return a + b;
}

// Subtração (subtraction)
function subtract(a, b) {
  return a - b;
}

// Multiplicação (multiplication)
function multiply(a, b) {
  return a * b;
}

// Divisão (division; lança erro em caso de divisão por zero)
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Resto da divisão (modulo; lança erro se b for zero)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Potenciação (power): base elevada ao expoente
function power(base, exponent) {
  return base ** exponent;
}

// Raiz quadrada (square root; lança erro para números negativos)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

// Operações da CLI: função e quantidade de operandos
const operations = {
  add: { fn: add, arity: 2 },
  subtract: { fn: subtract, arity: 2 },
  multiply: { fn: multiply, arity: 2 },
  divide: { fn: divide, arity: 2 },
  modulo: { fn: modulo, arity: 2 },
  power: { fn: power, arity: 2 },
  sqrt: { fn: squareRoot, arity: 1 },
};

function main(args) {
  const [operation, ...rawOperands] = args;
  const op = Object.hasOwn(operations, operation) ? operations[operation] : undefined;

  if (!op || rawOperands.length !== op.arity) {
    console.error(
      'Uso: node calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>\n' +
        '     node calculator.js sqrt <n>'
    );
    return 1;
  }

  const operands = rawOperands.map((raw) => (raw.trim() === '' ? NaN : Number(raw)));
  if (!operands.every(Number.isFinite)) {
    console.error('Erro: os operandos devem ser números válidos.');
    return 1;
  }

  try {
    console.log(op.fn(...operands));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
