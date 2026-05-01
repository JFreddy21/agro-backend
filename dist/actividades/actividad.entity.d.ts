import { Cultivo } from '../cultivos/cultivo.entity';
export declare class Actividad {
    id: string;
    tipo: string;
    fecha: string;
    notas: string;
    cultivo: Cultivo;
    cultivoId: string;
    creadoEn: Date;
}
