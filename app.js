const express = require('express');
const conexion = require('./config/db');
const equiposRoutes = require('./routes/equiposRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Equipos funcionando');
});

conexion.connect((error) => {

    if (error) {
        console.log('Error de conexión');
        return;
    }

    console.log('Conexión exitosa a MySQL');

});

app.use('/equipos', equiposRoutes);

app.listen(3000, () => {
    console.log('Servidor ejecutándose');
});