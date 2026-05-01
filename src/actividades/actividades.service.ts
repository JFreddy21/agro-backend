import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Actividad } from './actividad.entity';

@Injectable()
export class ActividadesService {
  constructor(@InjectRepository(Actividad) private repo: Repository<Actividad>) {}

  async crear(cultivoId: string, tipo: string, fecha: string, notas: string) {
    const actividad = this.repo.create({ cultivoId, tipo, fecha, notas });
    return this.repo.save(actividad);
  }

  async listarPorCultivo(cultivoId: string) {
    return this.repo.find({ where: { cultivoId }, order: { fecha: 'DESC' } });
  }

  async actualizar(id: string, tipo: string, fecha: string, notas: string) {
    const actividad = await this.repo.findOne({ where: { id } });
    if (!actividad) throw new NotFoundException('Actividad no encontrada');
    actividad.tipo = tipo;
    actividad.fecha = fecha;
    actividad.notas = notas;
    return this.repo.save(actividad);
  }

  async eliminar(id: string) {
    const actividad = await this.repo.findOne({ where: { id } });
    if (!actividad) throw new NotFoundException('Actividad no encontrada');
    return this.repo.remove(actividad);
  }
}
