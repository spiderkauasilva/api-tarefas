const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json);

let tarefas = [
    { id: 1, descricao: "Estudar para a prova", status: true, frase: "vai dar certo!"},
    { id: 2, descricao: "Dar banho no cachorro", status: false, frase: "Não esquecer a toalha!"},
];

app.get("/tarefas", (req, res) => {
    res.json("<h1>Teste</h1>");
});

app.get("/tarefas", (req, res) => {
    res.json("<h1>Tarefas</h1>");
});

app.post("/novatarefas", (req, res) => {
    res.json("<h1>Criando Tarefas</h1>");
});

app.listen(PORT, () => {
    console.log("Servidor esta rodando!");
});