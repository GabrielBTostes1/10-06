//Relatório de Consultoria Arquitetural
//Consultores: [Seu Nome] e [Nome do Colega]

//1. O que é uma Classe Abstrata e por que a classe genérica 'Voo' não deve ser instanciada no nosso sistema do aeroporto?
//R: Uma Classe Abstrata serve como base para outras classes herdarem suas propriedades e métodos. No sistema do aeroporto, um 'Voo' genérico não existe na vida real, pois todo voo precisa ser especificamente um voo comercial, de carga, etc. Se permitirmos a instância de um 'Voo' genérico, isso pode gerar erros de cobrança e inconsistência de dados.

//2. Como o JavaScript usa a propriedade 'new.target' para simular a proteção de uma classe abstrata?
//R: O 'new.target' indica a classe que foi chamada com o operador 'new'. Se alguém tentar instanciar diretamente a classe mãe, como 'new Voo()', o 'new.target' apontará para a própria classe 'Voo'. Com isso, podemos lançar um erro se necessário, bloqueando a criação do objeto e simulando o comportamento de uma classe abstrata.

//3. Defina Polimorfismo com suas palavras e explique como ele resolveu o problema das taxas do Cargueiro e do Voo Comercial.
//R: Polimorfismo significa que objetos de classes diferentes podem responder ao mesmo método de formas específicas. Isso resolveu o problema permitindo que cada tipo de voo reescrevesse o método 'calcularTaxaEmbarque()'. O Voo Comercial calcula a taxa com base no número de passageiros, enquanto o Voo de Carga calcula com base nas toneladas. Dessa forma, eliminamos a taxa fixa errada de 50 reais para todos os voos.




class Voo {
    constructor(codigo) {
       
        if (new.target === Voo) {
            throw new Error("Não é possível instanciar a classe abstrata Voo diretamente.");
        }
        this.codigo = codigo;
    }

    calcularTaxaEmbarque() {
        return 50.00; 
    }
}

class VooComercial extends Voo {
    constructor(codigo, qtdPassageiros) {
        super(codigo);
        this.qtdPassageiros = qtdPassageiros;
    }

  
    calcularTaxaEmbarque() {
        return this.qtdPassageiros * 50.00;
    }
}

class VooCarga extends Voo {
    constructor(codigo, toneladas) {
        super(codigo);
        this.toneladas = toneladas;
    }

   
    calcularTaxaEmbarque() {
        return this.toneladas * 120.00;
    }
}


try {
    
    console.log("Tentando criar um Voo Fantasma...");
    let vooFantasma = new Voo("GEN-000"); 
    console.log(`Taxa Voo Fantasma: R$ ${vooFantasma.calcularTaxaEmbarque()}`);
} catch (erro) {
    console.error("Segurança do Sistema:", erro.message); 
}

try {
   
    console.log("\nTestando voos válidos:");
    
    let comercial = new VooComercial("BR-123", 100);
    console.log(`Taxa Voo Comercial (100 passageiros): R$ ${comercial.calcularTaxaEmbarque()}`); 

    let cargueiroPesado = new VooCarga("CARGO-99", 500);
    console.log(`Taxa Voo Cargueiro (500 toneladas): R$ ${cargueiroPesado.calcularTaxaEmbarque()}`); 
    
} catch (erro) {
    console.error("Erro no sistema:", erro.message);
}