//node 'nome do arquivo'. (run)
//dentro do constructor fica os valores padroes.

class Conta {
    dono
    #saldo
    #senha
    //# não deixa o valor ser alterado,
    constructor() {
        this.#saldo = 0;
    }

    definirSenha(pin) {
        this.#senha = pin
    }

    alterarSenha(atual, pin) {
        if (atual === this.#senha) {
            this.#senha = pin
        } else {
            console.log('Senha incorreta, tente novamente.')
        }
    }

    sacar(valorSaque, pin) {
        if (pin === this.#senha) {
            if ((this.#saldo - valorSaque) >= 0) {
                this.#saldo -= valorSaque
                console.log('O saque foi efetuado com sucesso!')
            } else {
                console.log('O saque não foi efetuado, saldo insuficiente.')
            }
        } else console.log('Senha incorreta.')
    }

    deposito(valorDeposito, pin) {
        if (pin === this.#senha) {
            if (Number.isFinite(valorDeposito) == true) { //verificação para saber se o número é float.
                if (valorDeposito < 0)
                    return console.log('O valor depositado não pode ser negativo.');
                if (valorDeposito > 5000)
                    return console.log('Valor muito alto para o depósito. Fale com a central.');
                this.#saldo += valorDeposito
                console.log('Depósito efetuado com sucesso!')
            } else {
                console.log('Depósito não efetuado. Erro de digitação de valor.')
            }
        } else console.log('Senha incorreta.')
    }

    extrato(pin) {
        if(pin === this.#senha){
        console.log(`Seu saldo é: ${this.#saldo}`)
        } else console.log('Senha incorreta.')
    }
}

minhaConta = new Conta()
minhaConta.definirSenha('aleixo')
minhaConta.deposito(600,'aleixo')
minhaConta.extrato('aleixo')
minhaConta.sacar(300,'aleixo')
minhaConta.extrato('aleixo')
minhaConta.alterarSenha('arthur', 'jose')