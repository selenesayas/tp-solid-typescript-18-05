/*
Problema:
Robot estaba obligado a implementar
métodos que no necesita.
*/

interface Trabajador {
  trabajar(): void;
}

interface Comedor {
  comer(): void;
}

interface Durmiente {
  dormir(): void;
}

class Humano
  implements Trabajador,
    Comedor,
    Durmiente
{
  trabajar(): void {
    console.log("Trabajando");
  }

  comer(): void {
    console.log("Comiendo");
  }

  dormir(): void {
    console.log("Durmiendo");
  }
}

class Robot implements Trabajador {
  trabajar(): void {
    console.log("Robot trabajando");
  }
}