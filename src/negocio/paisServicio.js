const repositorio = require('../acceso-datos/paisRepositorio');

class ErrorAplicacion extends Error {
  constructor(mensaje, estado = 500) {
    super(mensaje);
    this.name = 'ErrorAplicacion';
    this.estado = estado;
  }
}

function validarId(id) {
  const idNumerico = Number(id);
  if (!Number.isSafeInteger(idNumerico) || idNumerico <= 0) {
    throw new ErrorAplicacion('El identificador del país no es válido.', 400);
  }
  return idNumerico;
}

function validarDescripcion(descripcion) {
  if (typeof descripcion !== 'string') {
    throw new ErrorAplicacion('La descripción del país es obligatoria.', 400);
  }

  const limpia = descripcion.trim();
  if (!limpia) {
    throw new ErrorAplicacion('La descripción del país es obligatoria.', 400);
  }
  if (limpia.length > 255) {
    throw new ErrorAplicacion('La descripción no puede superar 255 caracteres.', 400);
  }
  return limpia;
}

async function listarPaises() {
  return repositorio.obtenerTodos();
}

async function buscarPais(id) {
  const pais = await repositorio.obtenerPorId(validarId(id));
  if (!pais) {
    throw new ErrorAplicacion('No se encontró el país solicitado.', 404);
  }
  return pais;
}

async function crearPais(descripcion) {
  return repositorio.crear(validarDescripcion(descripcion));
}

async function actualizarPais(id, descripcion) {
  const idNumerico = validarId(id);
  const descripcionLimpia = validarDescripcion(descripcion);
  if (!(await repositorio.actualizar(idNumerico, descripcionLimpia))) {
    throw new ErrorAplicacion('No se encontró el país solicitado.', 404);
  }
  return repositorio.obtenerPorId(idNumerico);
}

async function eliminarPais(id) {
  if (!(await repositorio.eliminar(validarId(id)))) {
    throw new ErrorAplicacion('No se encontró el país solicitado.', 404);
  }
}

module.exports = {
  ErrorAplicacion,
  listarPaises,
  buscarPais,
  crearPais,
  actualizarPais,
  eliminarPais
};
