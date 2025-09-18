const app = require('express')();
const PORT = 6111;

app.get('/ano/:ano', (req, res) => {
    try {
        const ano = parseInt(req.params.ano);

        if (isNaN(ano)) {
            return res.status(400).send("Erro: Digite um ano válido.");
        }

        const seraBissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;

        if (seraBissexto) {
            res.send(`O ano ${ano} é bissexto!!.`);
        } else {
            res.send(`O ano ${ano} não é bissexto :(.`);
        }
    } catch (error) {
        res.status(500).send("Erro: Falha no servidor.");
    }
});

app.use((req, res) => {
    res.status(404).send("Página não encontrada!")
});

app.listen(PORT, () => {
    console.log(`servidor executando em localhost na porta: ${PORT}`);
});