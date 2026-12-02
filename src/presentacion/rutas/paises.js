const express = require('express');
const servicio = require('../../negocio/paisServicio');

const router = express.Router();

router.get('/', async (req, res) => {
  const paises = await servicio.listarPaises();
  res.render('paises/index', {
    titulo: 'Países',
    paises,
    mensaje: req.query.mensaje
  });
});

router.get('/nuevo', (req, res) => {
  res.render('paises/formulario', {
    titulo: 'Nuevo país',
    encabezado: 'Agregar país',
    accion: '/paises',
    pais: { pais_descripcion: '' }
  });
});

router.post('/', async (req, res) => {
  await servicio.crearPais(req.body.pais_descripcion);
  res.redirect('/paises?mensaje=creado');
});

router.get('/:id/editar', async (req, res) => {
  const pais = await servicio.buscarPais(req.params.id);
  res.render('paises/formulario', {
    titulo: 'Editar país',
    encabezado: 'Editar país',
    accion: `/paises/${pais.pais_id}`,
    pais
  });
});

router.post('/:id', async (req, res) => {
  await servicio.actualizarPais(req.params.id, req.body.pais_descripcion);
  res.redirect('/paises?mensaje=actualizado');
});

router.post('/:id/eliminar', async (req, res) => {
  await servicio.eliminarPais(req.params.id);
  res.redirect('/paises?mensaje=eliminado');
});

module.exports = router;
