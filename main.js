const app = require('express')();
const PORT = 2666;

app.get('/soma/:numOne/:numTwo', (req, res) => {
  try {
    const numOne= parseFloat(req.params.numOne);
    const numTwo = parseFloat(req.params.numTwo);

    if (isNaN(numOne) || isNaN(numTwo)) {
      return res.status(400).send("Erro: Digite números válidos.");
    }

    const resultado = numOne + numTwo;
    res.send(`Resultado da soma: ${resultado}`);
  } catch (error) {
    res.status(500).send("Erro: Falha no servidor.");
  }
});

app.get('/subtracao/:numOne/:numTwo', (req, res) => {
  try {
    const numOne= parseFloat(req.params.numOne);
    const numTwo = parseFloat(req.params.numTwo);

    if (isNaN(numOne) || isNaN(numTwo)) {
      return res.status(400).send("Erro: Digite números válidos.");
    }

    const resultado = numOne - numTwo;
    res.send(`Resultado da subtração: ${resultado}`);
  } catch (error) {
    res.status(500).send("Erro: Falha no servidor.");
  }
});

app.get('/multiplicacao/:numOne/:numTwo', (req, res) => {
  try {
    const numOne= parseFloat(req.params.numOne);
    const numTwo = parseFloat(req.params.numTwo);

    if (isNaN(numOne) || isNaN(numTwo)) {
      return res.status(400).send("Erro: Digite números válidos.");
    }

    const resultado = numOne * numTwo;
    res.send(`Resultado da multiplicação: ${resultado}`);
  } catch (error) {
    res.status(500).send("Erro: Falha no servidor.");
  }
});

app.get('/divisao/:numOne/:numTwo', (req, res) => {
  try {
    const numOne= parseFloat(req.params.numOne);
    const numTwo = parseFloat(req.params.numTwo);

    if (isNaN(numOne) || isNaN(numTwo)) {
      return res.status(400).send("Erro: Digite números válidos.");
    }

    if (numTwo === 0) {
      return res.status(400).send("Erro: é impossível dividir por zero.");
    }

    const resultado = numOne / numTwo;
    res.send(`Resultado da divisão: ${resultado}`);
  } catch (error) {
    res.status(500).send("Erro: Falha no servidor.");
  }
});
