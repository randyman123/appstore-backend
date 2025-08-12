import { Aplicacion } from '../../aplicaciones/entities/aplicacion.entity';

export class Usuario {
  constructor(
    public nombreUsuario: string,
    public email: string,
    public password: string,
    public aplicacionesDescargadas: Aplicacion[] = [], // inicia vacío
  ) {
    this.nombreUsuario = nombreUsuario;
    this.email = email;
    this.password = password;
    this.aplicacionesDescargadas = aplicacionesDescargadas;
  }
}
