const pool = require('./conexion');

async function obtenerTodos() {
  const [filas] = await pool.query(
    'SELECT pais_id, pais_descripcion FROM paises ORDER BY pais_descripcion'
  );
  return filas;
}

async function obtenerPorId(id) {
  const [filas] = await pool.execute(
    'SELECT pais_id, pais_descripcion FROM paises WHERE pais_id = ?',
    [id]
  );
  return filas[0] || null;
}

async function crear(descripcion) {
  const [resultado] = await pool.execute(
    'INSERT INTO paises (pais_descripcion) VALUES (?)',
    [descripcion]
  );
  return obtenerPorId(resultado.insertId);
}

async function actualizar(id, descripcion) {
  const [resultado] = await pool.execute(
    'UPDATE paises SET pais_descripcion = ? WHERE pais_id = ?',
    [descripcion, id]
  );
  return resultado.affectedRows > 0;
}

async function eliminar(id) {
  const [resultado] = await pool.execute(
    'DELETE FROM paises WHERE pais_id = ?',
    [id]
  );
  return resultado.affectedRows > 0;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
