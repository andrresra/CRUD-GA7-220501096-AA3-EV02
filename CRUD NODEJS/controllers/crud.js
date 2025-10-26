const conexion = require('../database/db');

exports.save = (req,res) =>{
    const usuario = req.body.nombreApellido;
    const documento = req.body.documentoId;
    const telefono = req.body.telefonoUs;
    const correo = req.body.correUs;
    const rol = req.body.rol

    conexion.query('INSERT INTO usuarios SET ?', {
    nombreApellido: usuario,
    documentoId: documento,
    telefonoUs: telefono,
    correUS: correo,
    rol: rol
  }, (error, results) => {
    if (error) {
      console.error('Error al guardar:', error);
      res.status(500).send('Error al guardar');
    } else {
      console.log('Registro guardado correctamente');
      res.redirect('/');
    }
  });
};

exports.update = (req,res) =>{
    const id = req.body.id;
    const usuario = req.body.nombreApellido;
    const documento = req.body.documentoId;
    const telefono = req.body.telefonoUs;
    const correo = req.body.correUs;
    const rol = req.body.rol

    const datosActualizados = {
    nombreApellido: usuario,
    documentoId: documento,
    telefonoUs: telefono,
    correUS: correo,
    rol: rol
  };

    conexion.query('UPDATE usuarios SET ? WHERE id = ?', [datosActualizados, id],
         (error, results) => {
    if (error) {
      console.error('Error al guardar:', error);
      res.status(500).send('Error al guardar');
    } else {
      console.log('Registro guardado correctamente');
      res.redirect('/');
    }
  });
};