import { Controller, Get, Post, Body } from '@nestjs/common';
import { CreateReadingDto } from '../../dto/create-reading.dto';
import { CreateReadingUseCase } from '../../application/use-cases/create-reading.use-case';
import { GetLatestReadingUseCase } from '../../application/use-cases/get-latest-reading.use-case';
import { Reading } from '../../domain/entities/reading.model';

@Controller('readings')
export class ReadingsController {
    constructor(
        private readonly createReadingUseCase: CreateReadingUseCase,
        private readonly getLatestReadingUseCase: GetLatestReadingUseCase,
    ) { }

    @Post()
    create(@Body() createReadingDto: CreateReadingDto): Promise<Reading> {
        return this.createReadingUseCase.execute({
            sensor: createReadingDto.sensor,
            temperature: createReadingDto.temp,
            humidity: createReadingDto.humidity,
        });
    }

    @Get('latest')
    findLatest(): Promise<Reading | null> {
        return this.getLatestReadingUseCase.execute();
    }
}
