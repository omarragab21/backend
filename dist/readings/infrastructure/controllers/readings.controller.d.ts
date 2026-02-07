import { CreateReadingDto } from '../../dto/create-reading.dto';
import { CreateReadingUseCase } from '../../application/use-cases/create-reading.use-case';
import { GetLatestReadingUseCase } from '../../application/use-cases/get-latest-reading.use-case';
import { Reading } from '../../domain/entities/reading.model';
export declare class ReadingsController {
    private readonly createReadingUseCase;
    private readonly getLatestReadingUseCase;
    constructor(createReadingUseCase: CreateReadingUseCase, getLatestReadingUseCase: GetLatestReadingUseCase);
    create(createReadingDto: CreateReadingDto): Promise<Reading>;
    findLatest(): Promise<Reading | null>;
}
