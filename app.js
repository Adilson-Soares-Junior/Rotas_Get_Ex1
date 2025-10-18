const express = require("express"); // Importa o módulo Express
const app = express();              // Cria a aplicação
const PORT = 8030;                  // Define a porta onde o servidor vai rodar

// Rota /calculadora usando query parameters
// Exemplo: GET /calculadora?operacao=soma&numUm=4&numDois=6
app.get("/calculadora", (req, res) => {
    // Pegando os parâmetros da query string
    const operacao = req.query.operacao;
    const numUm = Number(req.query.numUm);
    const numDois = Number(req.query.numDois);

    // Verificando se os números são válidos
    if (isNaN(numUm) || isNaN(numDois)) {
        return res.send("Erro: Os parâmetros numUm e numDois devem ser números.");
    }

    let resultado; //Definição de variavel

    // Verifica qual operação será realizada
    switch (operacao) {
        case "soma":
            resultado = numUm + numDois;
            break;
        case "subtracao":
            resultado = numUm - numDois;
            break;
        case "multiplicacao":
            resultado = numUm * numDois;
            break;
        case "divisao":
            if (numDois === 0) {
                return res.send("Erro: Divisão por zero não é permitida.");
            }
            resultado = numUm / numDois;
            break;
        default:
            return res.send("Erro: Operação inválida. Use soma, subtracao, multiplicacao ou divisao.");
    }

    // Envia o resultado como resposta
    res.send(`Resultado: ${resultado}`);
});

// Inicia o servidor na porta 8000
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

//teste