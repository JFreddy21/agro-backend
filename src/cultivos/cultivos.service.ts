import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cultivo } from './cultivo.entity';

@Injectable()
export class CultivosService {
  constructor(@InjectRepository(Cultivo) private repo: Repository<Cultivo>) {}

  async crear(usuarioId: string, tipo: string, ubicacion: string, areaHectareas: number, fechaSiembra: string) {
    const cultivo = this.repo.create({ usuarioId, tipo, ubicacion, areaHectareas, fechaSiembra });
    return this.repo.save(cultivo);
  }

  async listar(usuarioId: string) {
    return this.repo.find({ where: { usuarioId }, order: { creadoEn: 'DESC' } });
  }

  async eliminar(id: string, usuarioId: string) {
    const cultivo = await this.repo.findOne({ where: { id, usuarioId } });
    if (!cultivo) throw new NotFoundException('Cultivo no encontrado');
    return this.repo.remove(cultivo);
  }
}
