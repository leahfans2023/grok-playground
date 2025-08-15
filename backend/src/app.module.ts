import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './common';
import { EquipmentTypesModule, AreasModule, ProductionLinesModule, EquipmentsModule, CatalogModule, TemplatesModule, EquipmentChecklistsModule } from './modules';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    EquipmentTypesModule,
    AreasModule,
    ProductionLinesModule,
    EquipmentsModule,
    CatalogModule,
    TemplatesModule,
    EquipmentChecklistsModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
