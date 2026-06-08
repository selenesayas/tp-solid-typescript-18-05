interface Notificador {
  enviar(mensaje: string): void;
}

class EmailNotificador
  implements Notificador
{
  enviar(mensaje: string): void {
    console.log(`Email: ${mensaje}`);
  }
}

class SMSNotificador
  implements Notificador
{
  enviar(mensaje: string): void {
    console.log(`SMS: ${mensaje}`);
  }
}

class ServicioNotificaciones {
  private notificadores:
    Notificador[] = [];

  agregar(
    notificador: Notificador
  ): void {
    this.notificadores.push(
      notificador
    );
  }

  notificarTodos(
    mensaje: string
  ): void {
    this.notificadores.forEach(
      n => n.enviar(mensaje)
    );
  }
}