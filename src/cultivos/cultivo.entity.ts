import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Actividad } from '../actividades/actividad.entity';

@Entity('cultivos')
export class Cultivo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  tipo: string;

  @Column()
  ubicacion: string;

  @Column('float')
  areaHectareas: number;

  @Column({ type: 'date' })
  fechaSiembra: string;

  @ManyToOne(() => User, (user) => user.cultivos, { onDelete: 'CASCADE' })
  usuario: User;

  @Column()
  usuarioId: string;

  @OneToMany(() => Actividad, (a) => a.cultivo)
  actividades: Actividad[];

  @CreateDateColumn()
  creadoEn: Date;
}
