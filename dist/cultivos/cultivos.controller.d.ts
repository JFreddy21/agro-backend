import { CultivosService } from './cultivos.service';
declare class CreateCultivoDto {
    tipo: string;
    ubicacion: string;
    areaHectareas: number;
    fechaSiembra: string;
}
export declare class CultivosController {
    private cultivosService;
    constructor(cultivosService: CultivosService);
    listar(req: any): Promise<import("./cultivo.entity").Cultivo[]>;
    crear(req: any, dto: CreateCultivoDto): Promise<import("./cultivo.entity").Cultivo>;
    eliminar(req: any, id: string): Promise<import("./cultivo.entity").Cultivo>;
}
export {};
