const express = require('express');
const { engine } = require('express-handlebars');
const methodOverride = require('method-override');
const sequelize = require('./src/config/database');
const estudanteRoutes = require('./Routes/estudanteRoutes');

const app = express();
const port = process.env.PORT || 3000;


app.use(express.urlencoded({ extended: true })); 
app.use(express.json()); 
app.use(methodOverride('_method')); 


app.engine('handlebars', engine({ 
  defaultLayout: 'main',
  runtimeOptions: {
    allowProtoPropertiesByDefault: true,
    allowProtoMethodsByDefault: true,
  }
}));
app.set('view engine', 'handlebars');
app.set('views', __dirname + '/views');


app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));


app.use(estudanteRoutes);


async function iniciar() {
  try {
    await sequelize.sync();
    app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`));
  } catch (error) {
    console.error('Erro ao iniciar o banco de dados:', error);
  }
}

iniciar();