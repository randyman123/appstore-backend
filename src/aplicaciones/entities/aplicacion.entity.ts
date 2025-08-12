import { SistemaOperativo } from '../../enums/sistema-operativo.enums';

export class Aplicacion {
  constructor(
    public id: number,
    public nombre: string,
    public precio: number,
    public sistemaOperativo: SistemaOperativo,
    public calificacion: number,
    public tamano: number, // MB
    public version: string,
    public descargas: number,
  ) {}
}
