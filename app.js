const express = require('express');
const { engine } = require('express-handlebars');
const { Sequelize } = require('sequelize');

const app = express();


app.engine('handlebars', engine());
app.set('view engine', 'handlebars');


const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
});


app.get('/', (req, res) => {
    res.send('Servidor Express funcionando com sucesso!');
});


const PORT = 3000;
app.listen(PORT, async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexão com o banco de dados estabelecida com sucesso.');
        console.log(`Servidor rodando em http://localhost:${PORT}`);
    } catch (error) {
        console.error('Não foi possível conectar ao banco de dados:', error);
    }
});