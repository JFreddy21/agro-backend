import { Repository } from 'typeorm';
import { Actividad } from './actividad.entity';
export declare class ActividadesService {
    private repo;
    constructor(repo: Repository<Actividad>);
    crear(cultivoId: string, tipo: string, fecha: string, notas: string): Promise<Actividad>;
    listarPorCultivo(cultivoId: string): Promise<Actividad[]>;
}
