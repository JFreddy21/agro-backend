import { User } from '../users/user.entity';
import { Actividad } from '../actividades/actividad.entity';
export declare class Cultivo {
    id: string;
    tipo: string;
    ubicacion: string;
    areaHectareas: number;
    fechaSiembra: string;
    usuario: User;
    usuarioId: string;
    actividades: Actividad[];
    creadoEn: Date;
}
