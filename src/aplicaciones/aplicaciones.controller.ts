import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AplicacionesService } from './aplicaciones.service';
import { CreateAplicacionDto } from './dto/create-aplicacion.dto';
import { UpdateAplicacionDto } from './dto/update-aplicacion.dto';

@Controller('aplicaciones')
export class AplicacionesController {
  constructor(private readonly aplicacionesService: AplicacionesService) {}

  @Post()
  create(@Body() createAplicacionDto: CreateAplicacionDto) {
    return this.aplicacionesService.create(createAplicacionDto);
  }

  @Get()
  findAll() {
    return this.aplicacionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.aplicacionesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateAplicacionDto: UpdateAplicacionDto,
  ) {
    return this.aplicacionesService.update(+id, updateAplicacionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.aplicacionesService.remove(+id);
  }
}
