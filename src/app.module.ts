import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReadingsModule } from './readings/readings.module';
import { Reading } from './readings/infrastructure/persistence/entities/readings.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [Reading],
      synchronize: true, // Auto-create tables (Dev only)
    }),
    ReadingsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
