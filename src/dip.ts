/*
Problema:
Aplicacion dependía directamente
de MySQL.
*/

interface BaseDeDatos {
  conectar(): void;
  guardar(datos: string): void;
}

class MySQLDatabase
  implements BaseDeDatos
{
  conectar(): void {
    console.log("MySQL");
  }

  guardar(datos: string): void {
    console.log(datos);
  }
}

class PostgreSQLDatabase
  implements BaseDeDatos
{
  conectar(): void {
    console.log("PostgreSQL");
  }

  guardar(datos: string): void {
    console.log(datos);
  }
}

class Aplicacion {
  constructor(
    private db: BaseDeDatos
  ) {}

  procesar(datos: string): void {
    this.db.conectar();
    this.db.guardar(datos);
  }
}