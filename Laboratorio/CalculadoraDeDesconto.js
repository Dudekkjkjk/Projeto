class CalculadoraDeDesconto {
    calcular(valor, vip){
        if(valor < 0){
            throw new Error('Valor não pode ser negativo');
        }
        let desconto = 0;
        if(valor <100){
            desconto = 0;
        } else if(valor <=500){
            desconto = 0.10
        } else if (valor > 500){
            desconto = 0.20;
        }
    if(vip){
        desconto += 0.05;
    }
    let valorComDesconto = valor - (valor * desconto);
    return valorComDesconto;
}}

module.exports = CalculadoraDeDesconto;