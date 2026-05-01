import { Cultivo } from '../cultivos/cultivo.entity';
export declare class User {
    id: string;
    nombre: string;
    nombreFinca: string;
    password: string;
    creadoEn: Date;
    cultivos: Cultivo[];
}
