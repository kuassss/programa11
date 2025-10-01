/*

Uma loja de artigos esportivos precisa desenvolver um sistema para cálculo do preço de venda que considere o desconto conforme a quantidade vendida. Para testar a primeira versão do programa, foi pedido para considerar que se o usuário comprar mais de R$ 550.00, ele ganha um desconto de 8% no preço final. Os itens de teste e preços da primeira versão do sistema são do tipo tênis: de vôlei que custa R$ 247.58, de futebol que custa R$ 179.57 e de basquete que custa R$ 260.89, 
respectivamente. Faça um programa que pergunte ao usuário quantos itens ele deseja comprar de cada produto e apresente o valor final de venda, considerando o possível desconto de 8%.

*/

function gerarDesconto(desconto, preco){
if(preco > 550 ){
    let totalDesconto = (100 - desconto) / 100
        let precofinal = preco * totalDesconto
        
return precofinal

}
    
        
else{
    return preco
}

   



}

function calcularPreco(qtdevolei, qtdefutebol, qtdebasquete){

    let preco = (qtdevolei * 247.58) + (qtdefutebol * 179.57) + (qtdebasquete * 260.89)
    return preco

}

function principal(){
// entrada de dados
let qtdevolei = Number(document.getElementById('qtdevolei').value) 

qtdefutebol = Number(document.getElementById('qtdefutebol').value)

qtdebasquete= Number(document.getElementById('qtdefutebol').value)

desconto = 8 

let valorTotal = calcularPreco(qtdevolei, qtdefutebol, qtdebasquete)
let valorFinal = gerarDesconto (desconto,valorTotal)

console.log(valorFinal)

resposta.innerHTML = ``
resposta.innerHTML += ` o valor total da sua compra é ${valorTotal}<br> `
resposta.innerHTML += ` o Valor com desconto ficou ${valorFinal}<br>`



}

