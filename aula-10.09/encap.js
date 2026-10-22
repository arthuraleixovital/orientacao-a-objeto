// classe que faz a ponte entre duas contas, tipo um intermediário da transferência
class BancoCentral{
     // static pra não precisar dar new, só chamar BancoCentral.transferirValor(...)
     static transferirValor(emitente, destino, valor, senha)
     {        
          // só deposita no destino se o saque na conta de origem deu certo (retornou true)
          if(emitente.sacar(valor,senha))
            destino.depositoViaBC(valor);
     }
}

class Pessoa{
    // o # deixa o atributo privado, só dá pra mexer nele aqui dentro da classe
    #nome
    #cpf
    #dataNasc
    #endereco
    
    // como o #nome é privado, precisei do get pra poder ler ele lá fora
    get nome()
    {
        return this.#nome;
    }

    // o constructor roda quando faço new Pessoa(...) e já guarda os dados
    constructor(cpf, nome, dataNasc)
    {
       this.#cpf = cpf
       this.#nome = nome
       this.#dataNasc = dataNasc       
    }

    // cria uma conta e passa "this" pra conta saber de quem ela é
    criarConta(){
        return new Conta(this)
    }
}

class Conta {
    #senha = "admin"   // senha padrão de todas as contas
    #dono
    #saldo
    constructor(dono) {
        this.#saldo = 0;  // toda conta começa zerada
        this.#dono = dono
    }

    //get sempre retorna algo
    get saldo()    { 
        // se passar de 300 não mostra o valor real
        if( this.#saldo <= 300 )
             return this.#saldo;
        else
            return "Valor impede demonstração";
    }

    //set é pra atualizar o valor
    set saldo(valor)    {
        this.#saldo += valor;
    }

    sacar(valorSaque, senha) {    
        // antes de sacar faz as validações, e se alguma falhar já retorna false e para
        if(valorSaque <= 0)
        {
            console.log("Não é possível sacar valor negativo")
            return false
        }    
        if(!this.validarSenha(senha))
        {
            console.log("Senha incorreta")
            return false
        }
        // confere se sobra saldo depois do saque (não pode ficar negativo)
        if ((this.#saldo - valorSaque) >= 0) {
            this.#saldo -= valorSaque
            return true   // esse true é o que libera o depósito no BancoCentral
        }else
            {
                console.log("Saldo insuficiente")
                return false
            }

    }

    extrato(senha)
    {
        if(!this.validarSenha(senha))
        {
            console.log("Senha incorreta")
            return
        }
        // template string (crases) pra misturar texto com as variáveis
        console.log(`${this.#dono.nome}, seu saldo é ${this.#saldo}`)
    }

    depositar(valor,senha)//sobrecarga
    {
        if(!this.validarSenha(senha))
        {
            console.log("Senha incorreta")
            return
        }
        if(valor < 0){
            console.log("O valor depositado não pode ser negativo")
            return;
        }
        // limite de depósito direto, acima disso só no caixa
        if(valor > 5000){
            console.log("Valor muito alto. Dirija-se ao caixa. Atendimento das 10:00h às 15:00hs")
            return;
        }
        this.#saldo += valor
    }

    // esse é o depósito usado na transferência, não pede senha porque a senha já foi checada no saque
    depositoViaBC(saldo)
    {
        this.#saldo += saldo
    }

    // compara a senha digitada com a senha da conta, retorna true ou false
    validarSenha(senha)
    {
        return senha === this.#senha
    }

    exibirDadosConta(){
        return this.#dono.nome
    }
}

class Banco {
    #contas = [];   // lista onde ficam guardadas as contas do banco

    addConta(conta){
        this.#contas.push(conta)
    }

    exibirContasRegistradas(){
        console.log('Donos de conta deste banco')
        // percorre a lista e mostra o nome do dono de cada conta
        this.#contas.forEach( conta =>{
            console.log(conta.exibirDadosConta())
        })
    }
}

// criando os objetos pra testar
santander = new Banco()
Jose = new Pessoa(126365, "José Silva", "10/10/88")
Manoel = new Pessoa(123654,"Manoel Costa", "10/10/10")

// a conta do José já é criada e registrada no banco direto, já a do Manoel fica guardada numa variável
santander.addConta(Jose.criarConta())
contaManoel = Manoel.criarConta()
santander.exibirContasRegistradas()
//contaCopia = contaJose
//Fazer operação de transferência
//contaJose.depositar(50, "admin")
contaManoel.depositar(150, "admin")
//contaJose.extrato("admin")
contaManoel.extrato("admin")

// BC = new BancoCentral()
//BancoCentral.transferirValor(contaJose, contaManoel, 40, "admin")

//contaJose.extrato("admin")
contaManoel.extrato("admin")
//contaCopia.extrato("admin")
//contaCopia2 = contaCopia

//contaCopia.depositar(1000,"admin")
console.log("---------------------------")
//contaJose.extrato("admin")
contaManoel.extrato("admin")
//contaCopia.extrato("admin")
console.log("--")
//contaCopia2.extrato("admin")