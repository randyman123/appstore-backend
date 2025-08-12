import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
  Max,
} from 'class-validator';
import { SistemaOperativo } from '../../enums/sistema-operativo.enums';

export class CreateAplicacionDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @Min(0)
  precio: number;

  @IsEnum(SistemaOperativo)
  sistemaOperativo: SistemaOperativo;

  @IsNumber()
  @Min(0)
  @Max(5)
  calificacion: number;

  @IsNumber()
  @IsPositive()
  tamano: number;

  @IsString()
  @IsNotEmpty()
  version: string;

  @IsInt()
  @Min(0)
  descargas: number;
}
