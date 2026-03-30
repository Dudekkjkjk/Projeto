const CalculadoraDeDesconto = require('./CalculadoraDeDesconto');

describe('CalculadoraDeDesconto', () => {

    test('deve retornar 50 para o valor 50 sem VIP', () => {
        const calculadora = new CalculadoraDeDesconto();
        const resultado = calculadora.calcular(50, false);
        expect(resultado).toBe(50);
    });

    test('deve retornar 180 para o valor 200 sem VIP', () => {
        const calculadora = new CalculadoraDeDesconto();
        const resultado = calculadora.calcular(200, false);
        expect(resultado).toBe(180);
    });

    test('deve retornar 480 para o valor 600 sem VIp', () => {
        const calculadora = new CalculadoraDeDesconto();
        const resultado = calculadora.calcular(600, false);
        expect(resultado).toBe(480);
    });

    test('deve retornar 170 para o valor 200 com VIP', () => {
        const calculadora = new CalculadoraDeDesconto();
        const resultado = calculadora.calcular(200, true);
        expect(resultado).toBe(170);
    });

    test('erro por conta do valor negativo', () => {
        const calculadora = new CalculadoraDeDesconto();
        expect(() => {
            calculadora.calcular(-50, false);
        }).toThrow('Valor não pode ser negativo');
    })
});

