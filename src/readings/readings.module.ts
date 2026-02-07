import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReadingsController } from './infrastructure/controllers/readings.controller';
import { ReadingRepository } from './infrastructure/persistence/repositories/reading.repository';
import { Reading } from './infrastructure/persistence/entities/readings.entity';
import { CreateReadingUseCase } from './application/use-cases/create-reading.use-case';
import { GetLatestReadingUseCase } from './application/use-cases/get-latest-reading.use-case';

@Module({
    imports: [TypeOrmModule.forFeature([Reading])],
    controllers: [ReadingsController],
    providers: [
        CreateReadingUseCase,
        GetLatestReadingUseCase,
        {
            provide: 'IReadingRepository',
            useClass: ReadingRepository,
        },
    ],
})
export class ReadingsModule { }
