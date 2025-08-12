import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Aplicacion } from '../../aplicaciones/entities/aplicacion.entity';

export class Resena {
  constructor(
    public id: number,
    public usuario: Usuario,
    public aplicacion: Aplicacion,
    public calificacion: number,
    public texto: string,
    public fecha: Date,
  ) {
    this.id = id;
    this.usuario = usuario;
    this.aplicacion = aplicacion;
    this.calificacion = calificacion;
    this.texto = texto;
    this.fecha = new Date();
  }
}
