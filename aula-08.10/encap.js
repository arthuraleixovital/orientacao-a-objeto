
class Candidatos {
    #nome;
    #partido;
    #numero;
    constructor(nome, partido, numero) {
        this.#nome = nome;
        this.#partido = partido;
        this.#numero = numero;
    }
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
    candidatos = {};
    adicionarCandidato(candidato) {
        this.candidatos[candidato.numero] = {
            candidato: candidato,
            votos: 0
        };
    }
    adicionarVoto(numero) {
        if (this.candidatos[numero]) {
            this.candidatos[numero].votos++;
        } else {
            console.log("Candidato não encontrado!");
        }
    }
    resultadoVotos() {
        for (const numero in this.candidatos) {
            const dados = this.candidatos[numero];

            console.log(
                `${dados.candidato.nome} (${dados.candidato.partido}): ${dados.votos} votos`
            );
        }
    }
}

const eleicao = new Eleicao();

const candidato1 = new Candidatos("Arthur", "Partido A", 10);
const candidato2 = new Candidatos("Pedro", "Partido B", 20);

eleicao.adicionarCandidato(candidato1);
eleicao.adicionarCandidato(candidato2);

eleicao.adicionarVoto(10);
eleicao.adicionarVoto(10);
eleicao.adicionarVoto(20);

eleicao.resultadoVotos();
