import { Controller, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsString, IsNotEmpty } from 'class-validator';
import { UsersService } from './users.service';

class UpdatePerfilDto {
  @IsString() @IsNotEmpty() nombre: string;
  @IsString() @IsNotEmpty() nombreFinca: string;
}

@Controller('users')
@UseGuards(AuthGuard('jwt'))
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('perfil')
  getPerfil(@Request() req) {
    const { password, ...user } = req.user;
    return user;
  }

  @Put('perfil')
  async updatePerfil(@Request() req, @Body() dto: UpdatePerfilDto) {
    return this.usersService.actualizar(req.user.id, dto.nombre, dto.nombreFinca);
  }
}
