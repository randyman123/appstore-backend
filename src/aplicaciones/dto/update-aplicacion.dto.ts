import { PartialType, PickType } from '@nestjs/mapped-types';
import { CreateAplicacionDto } from './create-aplicacion.dto';

export class UpdateAplicacionDto extends PartialType(
  PickType(CreateAplicacionDto, ['version', 'precio', 'tamano'] as const),
) {}
