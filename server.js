const express = require('express')
const app = express()
const PORT = 3000

app.use(express.static(__dirname));
app.get('/mensagem', (req, res) => {
    res.json({mensagem: "bem-vindo ao servidor"});
});

app.get('/hora', (req, res) => {
    const data = new Date();
    const hora = data.toLocaleTimeString('pt-BR');
    res.json({ hora });
});

app.listen(PORT, () =>{
    console.log(`servidor rodando em http://localhost:${PORT}`);

});

