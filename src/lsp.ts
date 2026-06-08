/*
Problema original:
Cuadrado heredaba de Rectangulo y
cambiaba el comportamiento esperado.
*/

// CORRECCIÓN

interface Forma {
  calcularArea(): number,
}

class Rectangulo implements Forma {
  constructor(
    private ancho: number,
    private alto: number
  ) {}

  calcularArea(): number {
    return this.ancho * this.alto;
  }
}

class Cuadrado implements Forma {
  constructor(private lado: number) {}

  calcularArea(): number {
    return this.lado ** 2;
  }
}
export {};