//node 'nome do arquivo'. (run)
//dentro do constructor fica os valores padroes.

class Conta{
    dono
    #saldo
    //# não deixa o valor ser alterado,
    constructor()
    {
        this.#saldo = 0;
    }

    sacar(valorSaque)
    {
        if((this.#saldo-valorSaque) >= 0){
            this.#saldo -= valorSaque
            console.log('O saque foi efetuado com sucesso!')
        } else {
            console.log('O saque não foi efetuado pois a conta ficaria negativada.')
        }
    }

    deposito(valorDeposito)
    {
        if(Number.isFinite(valorDeposito) == true){ //verificação para saber se o número é inteiro.
            if(valorDeposito < 0)
                return;
            if(valorDeposito > 5000)
                return;
            this.#saldo += valorDeposito
            console.log('Depósito efetuado com sucesso!')
        } else {
            console.log('Depósito não efetuado. Erro de digitação de valor.')
        }
    }

    extrato()
    {
        console.log(`Seu saldo é: ${this.#saldo}`)
    }
}

minhaConta = new Conta()
minhaConta.deposito(600)
minhaConta.extrato()
minhaConta.sacar(300)
minhaConta.extrato()