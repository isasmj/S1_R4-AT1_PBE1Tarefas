const app = require('express')();
const PORT = 8654;

app.get("/imc", (req, res) => {
  try {
    const peso = parseFloat(req.query.peso);
    const altura = parseFloat(req.query.altura);

    if (isNaN(peso) || isNaN(altura) ) {
      return res.status(400).send("Erro: Peso e altura devem ser números .");
    }

    const imc = peso / (altura * altura);
    let categoria;

    if (imc < 18.5) {
      categoria = "Abaixo do peso";
    } else if (imc >= 18.5 && imc < 25) {
      categoria= "Peso normal";
    } else if (imc >= 25 && imc < 30) {
      categoria = "Sobrepeso";
    } else {
      categoria = "Obesidade";
    }

    res.send(`IMC: ${imc.toFixed(2)} - ${categoria}`);
  } catch (error) {
    res.status(500).send("Erro: Falha no servidor.");
  }
});

app.use((req, res) => {
    res.status(404).send('Página não encontrada!')
});

app.listen(PORT, () => {
    console.log(`servidor executando em localhost na porta: ${ PORT }`);
});