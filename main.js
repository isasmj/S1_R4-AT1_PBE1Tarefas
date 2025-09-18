const app = require('express')();
const PORT = 3555;

app.get('/calculadora', (req, res) => {
    try {
        const { operacao, numOne, numTwo } = req.query;
        const n1 = parseFloat(numOne);
        const n2 = parseFloat(numTwo);

        if (isNaN(n1) || isNaN(n2)) {
            return res.status(400).send("Erro: Os números devem ser números válidos.");
        }

        let resultado;


        if (operacao === "soma") {
            resultado = n1 + n2;
        } else if (operacao === "subtracao") {
            resultado = n1 - n2;
        } else if (operacao === "multiplicacao") {
            resultado = n1 * n2;
        } else if (operacao === "divisao") {
            if (n2 === 0) {
                return res.status(400).send("Erro: Não é possível dividir por zero.");
            }
            resultado = n1 / n2;
        } else {
            return res.status(400).send("Erro: Operação inválida. Use soma, subtracao, multiplicacao ou divisao.");
        }

        res.send(`Resultado da ${operacao} é igual a ${resultado}`)
    } catch (error) {
        res.send("Insira dois numeros de forma correta");
    }
});

app.use((req, res) => {
    res.status(404).send("Página não encontrada!")
});

app.listen(PORT, () => {
    console.log(`servidor executando em localhost na porta: ${PORT}`);
}); 