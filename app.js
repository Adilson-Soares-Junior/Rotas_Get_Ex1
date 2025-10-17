const express = require("express"); //Importando o modulo
const app = express(); // Criando aplicação
const PORT = 8000; // Definindo a porta

//const: valor constante — não pode ser reatribuído depois de atribuído.

//let e var: valor variável — você pode alterar o valor durante a execução.

// Rota: /Exercicios/soma/5/10
app.get("/Exercicios/soma/:numUm/:numDois", (req, res) => { //Criando a rota da soma 
    
    //req (request): Representa a requisição feita pelo cliente.

    //res (response): Representa a resposta que será enviada de volta ao cliente.
    
    const numUm = Number(req.params.numUm);      // Pegando e convertendo os valores com o Number
    const numDois = Number(req.params.numDois);  // Pegando e convertendo os valores com o Number

    //Params é um objeto em Express que contém parâmetros dinâmicos da URL.

    //Esses parâmetros são definidos com o : na rota, e permitem que você captura dados passados na URL quando alguém faz uma requisição.

    if (isNaN(numUm) || isNaN(numDois)) {
        return res.send("Erro: os parâmetros devem ser números.");
    } // Validando os valores, Se algum valor não for número, responde com uma mensagem de erro.

    const resultado = numUm + numDois; // Calculando e respodendo, Soma os dois números e envia o resultado como texto simples.
    res.send(`Resultado da soma: ${resultado}`);
});

app.listen(PORT, () => { //Ligando o servidor, Inicia o servidor na porta 8000 e mostra uma mensagem no console.
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});