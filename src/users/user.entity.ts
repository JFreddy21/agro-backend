import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Cultivo } from '../cultivos/cultivo.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  nombre: string;

  @Column()
  nombreFinca: string;

  @Column()
  password: string;

  @Column({ nullable: true, default: '' })
  telefono: string;

  @CreateDateColumn()
  creadoEn: Date;

  @OneToMany(() => Cultivo, (cultivo) => cultivo.usuario)
  cultivos: Cultivo[];
}
