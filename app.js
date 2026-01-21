import express from 'express';

const alunos = [
  { nome: "João", media: 10.0 },
  { nome: "Maria", media: 8.3 },
  { nome: "Pedro", media: 5.2 },
  { nome: "Ana", media: 6.8 },
  { nome: "Carlos", media: 8.7 }
];

const app = express();

app.get('/alunos', (req, res) => {
    res.json(alunos);
})

app.listen(3000, () => {
    console.log("Ta rodando direitin fi")
})