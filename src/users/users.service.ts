import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async crear(nombre: string, nombreFinca: string, password: string, telefono = ''): Promise<User> {
    const existe = await this.repo.findOne({ where: { nombre } });
    if (existe) throw new ConflictException('El usuario ya existe');
    const hash = await bcrypt.hash(password, 10);
    const user = this.repo.create({ nombre, nombreFinca, password: hash, telefono });
    return this.repo.save(user);
  }

  async buscarPorNombre(nombre: string): Promise<User | null> {
    return this.repo.findOne({ where: { nombre } });
  }

  async buscarPorId(id: string): Promise<User> {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  async actualizar(id: string, nombre: string, nombreFinca: string, telefono = ''): Promise<User> {
    const user = await this.buscarPorId(id);
    user.nombre = nombre;
    user.nombreFinca = nombreFinca;
    user.telefono = telefono;
    return this.repo.save(user);
  }
}
