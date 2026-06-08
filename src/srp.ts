// VIOLA SRP

class UsuarioIncorrecto {
  constructor(
    public nombre: string,
    public email: string
  ) {}

  guardarUsuario(): void {
    console.log("Guardando usuario");
  }

  enviarEmail(mensaje: string): void {
    console.log(`Email: ${mensaje}`);
  }

  validarEmail(): boolean {
    return this.email.includes("@");
  }
}

/*
Problema:
La clase tiene más de una responsabilidad:
- Maneja datos
- Guarda en BD
- Envía emails
*/

// CORRECCIÓN

class Usuario {
  constructor(
    public nombre: string,
    public email: string
  ) {}

  validarEmail(): boolean {
    return this.email.includes("@");
  }
}

class UsuarioRepositorio {
  guardar(usuario: Usuario): void {
    console.log(`Guardando ${usuario.nombre}`);
  }
}

class EmailService {
  enviar(usuario: Usuario, mensaje: string): void {
    console.log(
      `Email para ${usuario.email}: ${mensaje}`
    );
  }
}