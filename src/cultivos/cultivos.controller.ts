import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsString, IsNotEmpty, IsNumber, IsDateString } from 'class-validator';
import { CultivosService } from './cultivos.service';

class CreateCultivoDto {
  @IsString() @IsNotEmpty() tipo: string;
  @IsString() @IsNotEmpty() ubicacion: string;
  @IsNumber() areaHectareas: number;
  @IsDateString() fechaSiembra: string;
}

@Controller('cultivos')
@UseGuards(AuthGuard('jwt'))
export class CultivosController {
  constructor(private cultivosService: CultivosService) {}

  @Get()
  listar(@Request() req) {
    return this.cultivosService.listar(req.user.id);
  }

  @Post()
  crear(@Request() req, @Body() dto: CreateCultivoDto) {
    return this.cultivosService.crear(req.user.id, dto.tipo, dto.ubicacion, dto.areaHectareas, dto.fechaSiembra);
  }

  @Delete(':id')
  eliminar(@Request() req, @Param('id') id: string) {
    return this.cultivosService.eliminar(id, req.user.id);
  }
}
