import { AuthService } from './auth.service';
declare class RegisterDto {
    nombre: string;
    nombreFinca: string;
    password: string;
}
declare class LoginDto {
    nombre: string;
    password: string;
}
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        token: string;
        usuario: {
            id: string;
            nombre: string;
            nombreFinca: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        token: string;
        usuario: {
            id: string;
            nombre: string;
            nombreFinca: string;
        };
    }>;
}
export {};
