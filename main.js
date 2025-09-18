const app = require('express')();
const PORT = 5222;

app.get('/operacao/:tipo', (req, res) => {
    try {
        const { tipo } = req.params;
        const { numUno, numDos } = req.query;
        const n1 = parseFloat(numUno);
        const n2 = parseFloat(numDos);

        if (isNaN(n1) || isNaN(n2)) {
            return res.status(400).send("Erro: Insira números válidos.");
        }

        let resultado;
        switch (tipo) {
            case 'soma':
                resultado = n1 + n2;
                break;
            case 'subtracao':
                resultado = n1 - n2;
                break;
            case 'multiplicacao':
                resultado = n1 * n2;
                break;
            case 'divisao':
                if (n2 === 0) {
                    return res.status(400).send("Erro:  é impossível dividir por zero.");
                }
                resultado = n1 / n2;
                break;
            default:
                return res.status(400).send("Erro: Tipo de operação inválido. ");
        }

        res.send(`Resultado da ${ tipo }: ${ resultado }`);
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