import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UsersService {
    private repo;
    constructor(repo: Repository<User>);
    crear(nombre: string, nombreFinca: string, password: string): Promise<User>;
    buscarPorNombre(nombre: string): Promise<User | null>;
    buscarPorId(id: string): Promise<User>;
    actualizar(id: string, nombre: string, nombreFinca: string): Promise<User>;
}
