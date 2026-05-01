import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(nombre: string, nombreFinca: string, password: string, telefono = '') {
    const user = await this.usersService.crear(nombre, nombreFinca, password, telefono);
    const token = this.jwtService.sign({ sub: user.id, nombre: user.nombre });
    return { token, usuario: { id: user.id, nombre: user.nombre, nombreFinca: user.nombreFinca, telefono: user.telefono } };
  }

  async login(nombre: string, password: string) {
    const user = await this.usersService.buscarPorNombre(nombre);
    if (!user) throw new UnauthorizedException('Nombre o contraseña incorrectos');
    const valido = await bcrypt.compare(password, user.password);
    if (!valido) throw new UnauthorizedException('Nombre o contraseña incorrectos');
    const token = this.jwtService.sign({ sub: user.id, nombre: user.nombre });
    return { token, usuario: { id: user.id, nombre: user.nombre, nombreFinca: user.nombreFinca, telefono: user.telefono ?? '' } };
  }
}
