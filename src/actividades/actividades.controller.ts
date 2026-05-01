import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsString, IsNotEmpty, IsDateString, IsOptional } from 'class-validator';
import { ActividadesService } from './actividades.service';

class CreateActividadDto {
  @IsString() @IsNotEmpty() tipo: string;
  @IsDateString() fecha: string;
  @IsString() @IsOptional() notas?: string;
}

@Controller('cultivos/:cultivoId/actividades')
@UseGuards(AuthGuard('jwt'))
export class ActividadesController {
  constructor(private actividadesService: ActividadesService) {}

  @Get()
  listar(@Param('cultivoId') cultivoId: string) {
    return this.actividadesService.listarPorCultivo(cultivoId);
  }

  @Post()
  crear(@Param('cultivoId') cultivoId: string, @Body() dto: CreateActividadDto) {
    return this.actividadesService.crear(cultivoId, dto.tipo, dto.fecha, dto.notas || '');
  }

  @Put(':id')
  actualizar(@Param('id') id: string, @Body() dto: CreateActividadDto) {
    return this.actividadesService.actualizar(id, dto.tipo, dto.fecha, dto.notas || '');
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.actividadesService.eliminar(id);
  }
}
