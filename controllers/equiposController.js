const conexion = require('../config/db');

const obtenerEquipos = (req, res) => {

    const sql = 'SELECT * FROM equipos';

    conexion.query(sql, (error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al obtener equipos'
            });
        }

        res.json(resultados);

    });

};

const obtenerEquipoPorId = (req, res) => {

    const id = req.params.id;

    const sql = 'SELECT * FROM equipos WHERE id = ?';

    conexion.query(sql, [id], (error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al buscar equipo'
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: 'Equipo no encontrado'
            });
        }

        res.json(resultados[0]);

    });

};

const crearEquipo = (req, res) => {

    const {
        tipo_equipo,
        marca,
        numero_serie,
        estado_operativo
    } = req.body;

    const sql = `
        INSERT INTO equipos
        (tipo_equipo, marca, numero_serie, estado_operativo)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [tipo_equipo, marca, numero_serie, estado_operativo],
        (error, resultado) => {

            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al crear equipo'
                });
            }

            res.status(201).json({
                mensaje: 'Equipo creado correctamente',
                id: resultado.insertId
            });

        }
    );

};

const actualizarEquipo = (req, res) => {

    const id = req.params.id;

    const {
        tipo_equipo,
        marca,
        numero_serie,
        estado_operativo
    } = req.body;

    const sql = `
        UPDATE equipos
        SET
            tipo_equipo = ?,
            marca = ?,
            numero_serie = ?,
            estado_operativo = ?
        WHERE id = ?
    `;

    conexion.query(
        sql,
        [
            tipo_equipo,
            marca,
            numero_serie,
            estado_operativo,
            id
        ],
        (error, resultado) => {

            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al actualizar equipo'
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Equipo no encontrado'
                });
            }

            res.json({
                mensaje: 'Equipo actualizado correctamente'
            });

        }
    );

};

const eliminarEquipo = (req, res) => {

    const id = req.params.id;

    const sql = 'DELETE FROM equipos WHERE id = ?';

    conexion.query(sql, [id], (error, resultado) => {

        if (error) {
            return res.status(500).json({
                mensaje: 'Error al eliminar equipo'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Equipo no encontrado'
            });
        }

        res.json({
            mensaje: 'Equipo eliminado correctamente'
        });

    });

};

module.exports = {
    obtenerEquipos,
    obtenerEquipoPorId,
    crearEquipo,
    actualizarEquipo,
    eliminarEquipo
};