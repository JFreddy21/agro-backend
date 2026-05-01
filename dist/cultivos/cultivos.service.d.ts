import { Repository } from 'typeorm';
import { Cultivo } from './cultivo.entity';
export declare class CultivosService {
    private repo;
    constructor(repo: Repository<Cultivo>);
    crear(usuarioId: string, tipo: string, ubicacion: string, areaHectareas: number, fechaSiembra: string): Promise<Cultivo>;
    listar(usuarioId: string): Promise<Cultivo[]>;
    eliminar(id: string, usuarioId: string): Promise<Cultivo>;
}
