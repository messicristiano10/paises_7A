require('dotenv').config();

const path = require('node:path');
const express = require('express');
const pool = require('../acceso-datos/conexion');
const { ErrorAplicacion } = require('../negocio/paisServicio');
const rutasPaises = require('./rutas/paises');

const app = express();
const puerto = Number(process.env.PORT || 3000);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'vistas'));
app.use(express.urlencoded({ extended: false }));
app.use('/css', express.static(path.join(__dirname, 'public', 'css')));

app.get('/', (req, res) => res.redirect('/paises'));
app.use('/paises', rutasPaises);

app.use((req, res) => {
  res.status(404).render('error', {
    titulo: 'Página no encontrada',
    mensaje: 'La página solicitada no existe.'
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const estado = error instanceof ErrorAplicacion ? error.estado : 500;
  const mensaje =
    estado === 500
      ? 'Ocurrió un error inesperado. Verifica la conexión y la configuración de MySQL.'
      : error.message;

  if (estado === 500) {
    console.error(error);
  }

  res.status(estado).render('error', { titulo: 'Error', mensaje });
});

async function iniciarServidor() {
  try {
    await pool.query('SELECT 1');
    app.listen(puerto, () => {
      console.log(`Aplicación disponible en http://localhost:${puerto}`);
    });
  } catch (error) {
    console.error('No se pudo conectar con MySQL. Revisa el archivo .env y que MySQL esté iniciado.');
    console.error(error.message);
    process.exitCode = 1;
    await pool.end();
  }
}

iniciarServidor();
