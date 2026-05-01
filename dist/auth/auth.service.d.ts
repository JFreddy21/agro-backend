import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(nombre: string, nombreFinca: string, password: string): Promise<{
        token: string;
        usuario: {
            id: string;
            nombre: string;
            nombreFinca: string;
        };
    }>;
    login(nombre: string, password: string): Promise<{
        token: string;
        usuario: {
            id: string;
            nombre: string;
            nombreFinca: string;
        };
    }>;
}
