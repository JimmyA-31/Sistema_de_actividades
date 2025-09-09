import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",        
  password: "mysql",        
  database: "actividad_bd"
});

connection.connect((err) => {
  if (err) {
    console.error("Error de conexión: ", err);
    return;
  }
  console.log("Conectado a MySQL ");
});

export default connection;