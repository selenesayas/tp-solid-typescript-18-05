// VIOLA OCP

class CalculadoraAreaIncorrecta {
  calcular(
    forma: string,
    datos: any
  ): number {
    if (forma === "circulo") {
      return Math.PI * datos.radio ** 2;
    }

    if (forma === "rectangulo") {
      return datos.ancho * datos.alto;
    }

    return 0;
  }
}

/*
Problema:
Cada nueva figura obliga a modificar la clase.
*/

// CORRECCIÓN

interface Forma {
  calcularArea(): number;
}

class Circulo implements Forma {
  constructor(private radio: number) {}

  calcularArea(): number {
    return Math.PI * this.radio ** 2;
  }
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

class CalculadoraArea {
  calcularTotal(
    formas: Forma[]
  ): number {
    return formas.reduce(
      (t, f) => t + f.calcularArea(),
      0
    );
  }
}