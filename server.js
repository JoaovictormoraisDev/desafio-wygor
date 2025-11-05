const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;


function servirArquivo(res, arquivo, tipo) {
    fs.readFile(path.join(__dirname, arquivo), (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('Arquivo não encontrado');
        } else {
            res.writeHead(200, { 'Content-Type': tipo });
            res.end(data);
        }
    });
}


const server = http.createServer((req, res) => {

    if (req.url === '/' || req.url === '/index.html') {
        servirArquivo(res, 'index.html', 'text/html');
    }

    else if (req.url === '/script.js') {
        servirArquivo(res, 'script.js', 'text/javascript');
    }

    else if (req.url === '/style.css') {
        servirArquivo(res, 'style.css', 'text/css');
    }

    else if (req.url === '/hora') {
        const hora = new Date().toLocaleTimeString('pt-BR');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ hora }));
    }

    else if (req.url === '/mensagem') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ mensagem: 'Bem-vindo ao servidor Node.js puro!' }));
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Rota não encontrada');
    }
});


server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
