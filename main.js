const app = require('express')();
const PORT = 7000;



app.get('/saudacao/:nome', (req, res) => {
  try {
    const nome = req.params.nome;
    const hora = parseInt(req.query.hora);

    if (isNaN(hora)) {
      return res.status(400).send("Erro: A hora deve ser um número");
    }

    let saudacao;
    if (hora >= 6 && hora < 12) {
      saudacao = "Bom dia";
    } else if (hora >= 12 && hora < 18) {
      saudacao = "Boa tarde";
    } else {
      saudacao = "Boa noite";
    }

    res.send(`Olá ${saudacao}, ${nome}!!!! Como você está?`);
  } catch (error) {
    res.status(500).send("Erro: Falha no servidor.");
  }
});
app.use((req, res) => {
    res.status(404).send("Página não encontrada!")
});

app.listen(PORT, () => {
    console.log(`servidor executando em localhost na porta: ${ PORT }`);
});