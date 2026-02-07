import { Reading } from '../../domain/entities/reading.model';
import type { IReadingRepository } from '../../domain/repositories/reading.repository.interface';
export declare class CreateReadingUseCase {
    private readonly readingRepository;
    constructor(readingRepository: IReadingRepository);
    execute(data: Omit<Reading, 'id' | 'createdAt'>): Promise<Reading>;
}
