const mysql = require('mysql')
const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'crud_db'
});

conexion.connect((Error)=>{
    if(Error){
        console.log('el error de conexion es: '+Error);
        return
    }
    console.log('conectado ala bd');
});

module.exports = conexion;