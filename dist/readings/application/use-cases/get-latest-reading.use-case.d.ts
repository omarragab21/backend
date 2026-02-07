import { Reading } from '../../domain/entities/reading.model';
import type { IReadingRepository } from '../../domain/repositories/reading.repository.interface';
export declare class GetLatestReadingUseCase {
    private readonly readingRepository;
    constructor(readingRepository: IReadingRepository);
    execute(): Promise<Reading | null>;
}
