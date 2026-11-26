import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tienda } from './tiendas/entities/tienda.entity';
import { Articulo } from './articulos/entities/articulo.entity';
import { CrearListarController } from './articulos/crear-listar/controller';
import { CrearListarService } from './articulos/crear-listar/service';
import { CrearListarRepository } from './articulos/crear-listar/repository';
import { EliminarController } from './articulos/eliminar/controller';
import { EliminarService } from './articulos/eliminar/service';
import { EliminarRepository } from './articulos/eliminar/repository';
import { ModificarStockController } from './articulos/modificar-stock/controller';
import { ModificarStockService } from './articulos/modificar-stock/service';
import { ModificarStockRepository } from './articulos/modificar-stock/repository';
import { TrasladarController } from './articulos/trasladar/controller';
import { TrasladarService } from './articulos/trasladar/service';
import { TrasladarRepository } from './articulos/trasladar/repository';
import { ConsultarTiendaController } from './tiendas/consultar/controller';
import { ConsultarTiendaService } from './tiendas/consultar/service';
import { ConsultarTiendaRepository } from './tiendas/consultar/repository';
 
@Module({
  imports: [TypeOrmModule.forFeature([Tienda, Articulo])],
  controllers: [
    CrearListarController,
    EliminarController,
    ModificarStockController,
    TrasladarController,
    ConsultarTiendaController
  ],
  providers: [
    CrearListarService,
    CrearListarRepository,
    EliminarService,
    EliminarRepository,
    ModificarStockService,
    ModificarStockRepository,
    TrasladarService,
    TrasladarRepository,
    ConsultarTiendaService,
    ConsultarTiendaRepository
  ]
})
export class TallerModule {}