import { Controller, Post, Body } from '@nestjs/common';
import { IsString, IsNotEmpty, MinLength } from 'class-validator';
import { AuthService } from './auth.service';

class RegisterDto {
  @IsString() @IsNotEmpty() nombre: string;
  @IsString() @IsNotEmpty() nombreFinca: string;
  @IsString() @MinLength(4) password: string;
  @IsString() telefono?: string;
}

class LoginDto {
  @IsString() @IsNotEmpty() nombre: string;
  @IsString() @IsNotEmpty() password: string;
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto.nombre, dto.nombreFinca, dto.password, dto.telefono ?? '');
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto.nombre, dto.password);
  }
}
