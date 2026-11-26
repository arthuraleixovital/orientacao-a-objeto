class Mamifero { constructor(nome) { this.nome = nome; } }
class Peixe    { constructor(nome) { this.nome = nome; } }
class Ave      { constructor(nome) { this.nome = nome; } }
class Repteis  { constructor(nome) { this.nome = nome; } }
class Anfibios { constructor(nome) { this.nome = nome; } }

class Leao extends Mamifero {}
class Leoa extends Mamifero {}
class Macaco extends Mamifero {}
class Sardinha extends Peixe {}
class Tucunare extends Peixe {}
class Pardal extends Ave {}
class Aguia extends Ave {}

class Jaula {
  constructor(especie) {
    this.especie = especie;   // ex: Leao (a classe, não uma instância)
    this.animais = [];
  }

  adicionarAnimal(animal) {
    if (animal instanceof this.especie) {
      this.animais.push(animal);
    } else {
      throw new Error(`${animal.nome} não pertence à espécie desta jaula.`);
    }
  }
}

class Secao {
  constructor(nome, classeAnimalAceita) {
    this.nome = nome;
    this.classeAnimalAceita = classeAnimalAceita; // ex: Mamifero
    this.listaJaulas = [];
  }

  adicionarJaula(jaula) {
    if (jaula.especie.prototype instanceof this.classeAnimalAceita) {
      this.listaJaulas.push(jaula);
    } else {
      throw new Error(`A seção ${this.nome} não aceita jaulas dessa espécie.`);
    }
  }
}


class Zoologico{
    constructor(){
        this.secoes = [];
    }
    
    adicionarSecao(secao){
        this.secoes.push(secao)
    }

    relatorioAnimaisPorEspecie(especie) {
    const resultado = [];
        this.secoes.forEach((secao) => {
          secao.listaJaulas.forEach((jaula) => {
            jaula.animais.forEach((animal) => {
              if (animal instanceof especie) {
                resultado.push(animal.nome);
              }
            });
          });
        });
        return resultado;
    }

    relatorioAnimaisPorSecao(secao) {
    const resultado = [];
        secao.listaJaulas.forEach((jaula) => {
          jaula.animais.forEach((animal) => resultado.push(animal.nome));
        });
        return resultado;
    }

    relatorioSecoesPorClasse(classe) {
    return this.secoes
      .filter((secao) => secao.classeAnimalAceita === classe)
      .map((secao) => secao.nome);
    }
}

const leao = new Leao("Simba");
const leoa = new Leoa("Nala");
const aguia = new Aguia("Zeus");
const sardinha = new Sardinha("Sardo");

const jaulaLeao = new Jaula(Leao);
jaulaLeao.adicionarAnimal(leao);

const jaulaAguia = new Jaula(Aguia);
jaulaAguia.adicionarAnimal(aguia);

const secaoMamiferos = new Secao("Mamíferos 1", Mamifero);
secaoMamiferos.adicionarJaula(jaulaLeao);

const secaoAves = new Secao("Aves 1", Ave);
secaoAves.adicionarJaula(jaulaAguia);

const zoo = new Zoologico();
zoo.adicionarSecao(secaoMamiferos);
zoo.adicionarSecao(secaoAves);

console.log(zoo.relatorioAnimaisPorEspecie(Leao));       // ["Simba"]
console.log(zoo.relatorioAnimaisPorSecao(secaoAves));    // ["Zeus"]
console.log(zoo.relatorioSecoesPorClasse(Mamifero));     // ["Mamíferos 1"]

// Testes de erro
try { jaulaLeao.adicionarAnimal(leoa); }      catch (e) { console.log(e.message); }
try { jaulaLeao.adicionarAnimal(sardinha); }  catch (e) { console.log(e.message); }
try { secaoMamiferos.adicionarJaula(jaulaAguia); } catch (e) { console.log(e.message); }