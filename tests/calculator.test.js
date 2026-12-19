const { add, subtract } = require('../src/calculator');

describe('Calculatrice', () => {
  test('addition de deux nombres positifs', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('soustraction de deux nombres', () => {
    expect(subtract(10, 4)).toBe(6);
  });
});
