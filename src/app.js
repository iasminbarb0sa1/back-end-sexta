import express from 'express'

import mysql from 'mysql2/promise';

const app = express();

const pool = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'senai',
    database: 'api_node'
})


app.get("/", (req, res) => {
    res.send("Olá");
});

app.get("/usuarios/:id", async (req, res) => {
    const {id} = req.params
    const [results] = await pool.query(
        'SELECT * FROM usuario WHERE usuario_id=?', id
    );
    res.send(results)
})



app.get("/usuarios", async (req, res) => {
    const [results] = await pool.query(
        'SELECT * FROM usuario'
    );
    res.send(results)
})

app.listen(4000, () => {
    console.log(`Servidor rodando na posta: 4000`);
})