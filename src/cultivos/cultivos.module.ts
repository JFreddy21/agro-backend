import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cultivo } from './cultivo.entity';
import { CultivosService } from './cultivos.service';
import { CultivosController } from './cultivos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Cultivo])],
  providers: [CultivosService],
  controllers: [CultivosController],
})
export class CultivosModule {}
