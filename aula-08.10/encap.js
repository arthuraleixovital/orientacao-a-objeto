// classe que representa cada candidato (nome, partido e número de votação)
class Candidatos {
    // atributos privados com #, só a própria classe consegue mexer neles direto
    #nome;
    #partido;
    #numero;
    constructor(nome, partido, numero) {
        this.#nome = nome;
        this.#partido = partido;
        this.#numero = numero;
    }
    // como são privados, uso os getters pra poder ler os valores lá fora
    get numero() {
        return this.#numero;
    }
    get nome() {
        return this.#nome;
    }
    get partido() {
        return this.#partido;
    }
}

class Eleicao {
    // objeto onde a chave é o número do candidato, assim fica fácil achar ele na hora de votar
    candidatos = {};
    adicionarCandidato(candidato) {
        // guarda o candidato junto com o contador de votos, que começa em 0
        this.candidatos[candidato.numero] = {
            candidato: candidato,
            votos: 0
        };
    }
    adicionarVoto(numero) {
        // se existir candidato com esse número soma 1 voto, senão avisa que não achou
        if (this.candidatos[numero]) {
            this.candidatos[numero].votos++;
        } else {
            console.log("Candidato não encontrado!");
        }
    }
    resultadoVotos() {
        // for...in percorre as chaves do objeto, ou seja, os números dos candidatos
        for (const numero in this.candidatos) {
            const dados = this.candidatos[numero];

            // template string pra montar a mensagem com nome, partido e votos
            console.log(
                `${dados.candidato.nome} (${dados.candidato.partido}): ${dados.votos} votos`
            );
        }
    }
}

// criando a eleição e os candidatos pra testar
const eleicao = new Eleicao();

const candidato1 = new Candidatos("Arthur", "Partido A", 10);
const candidato2 = new Candidatos("Pedro", "Partido B", 20);

eleicao.adicionarCandidato(candidato1);
eleicao.adicionarCandidato(candidato2);

// 2 votos pro Arthur (10) e 1 pro Pedro (20)
eleicao.adicionarVoto(10);
eleicao.adicionarVoto(10);
eleicao.adicionarVoto(20);

// mostra a contagem final
eleicao.resultadoVotos();