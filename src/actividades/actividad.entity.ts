import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Cultivo } from '../cultivos/cultivo.entity';

@Entity('actividades')
export class Actividad {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  tipo: string;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ nullable: true })
  notas: string;

  @ManyToOne(() => Cultivo, (c) => c.actividades, { onDelete: 'CASCADE' })
  cultivo: Cultivo;

  @Column()
  cultivoId: string;

  @CreateDateColumn()
  creadoEn: Date;
}
