// importação de arquivo
const Pessoa = require("./pessoa.js")

let pessoa = new Pessoa("henry", 17)
 pessoa.apresentar();

let pessoa2 = new Pessoa("Katia", 53)
pessoa2.apresentar();


const Cachorro = require ("./cachorro.js")

let cachorro1 = new Cachorro("Kiara", "Caramelo");
let  cachorro2 = new Cachorro("shiuaua", "Golden");
 let cachorro3 = new Cachorro("mel", "Pincher");

cachorro1.latir();
cachorro2.latir();
cachorro3.latir();

const CalculadoraSimples = require('./calculadora');


const calculadora = new CalculadoraSimples();


calculadora.somar(5, 3);
calculadora.subtrair(5, 3);
calculadora.dividir(5, 0);
calculadora.multiplicar(5, 3);

const Carro = require('./carro');

const meuCarro = new Carro('ferrari ', 20);

meuCarro.mostrarVelocidadeAtual();
meuCarro.acelerar();
meuCarro.frear();
meuCarro.frear();
meuCarro.frear();

const Produto = require('./produto');

const meuProduto = new Produto('ar condicionado', 2600, 12);
meuProduto.mostrarEstoque();
meuProduto.comprar(3);
meuProduto.repor(5);
meuProduto.mostrarEstoque();