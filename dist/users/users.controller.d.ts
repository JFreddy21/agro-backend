import { UsersService } from './users.service';
declare class UpdatePerfilDto {
    nombre: string;
    nombreFinca: string;
}
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getPerfil(req: any): any;
    updatePerfil(req: any, dto: UpdatePerfilDto): Promise<import("./user.entity").User>;
}
export {};
