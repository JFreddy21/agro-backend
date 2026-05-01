import { ActividadesService } from './actividades.service';
declare class CreateActividadDto {
    tipo: string;
    fecha: string;
    notas?: string;
}
export declare class ActividadesController {
    private actividadesService;
    constructor(actividadesService: ActividadesService);
    listar(cultivoId: string): Promise<import("./actividad.entity").Actividad[]>;
    crear(cultivoId: string, dto: CreateActividadDto): Promise<import("./actividad.entity").Actividad>;
}
export {};
