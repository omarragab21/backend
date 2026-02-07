import { Injectable, Inject } from '@nestjs/common';
import { Reading } from '../../domain/entities/reading.model';
import type { IReadingRepository } from '../../domain/repositories/reading.repository.interface';

@Injectable()
export class CreateReadingUseCase {
    constructor(
        @Inject('IReadingRepository')
        private readonly readingRepository: IReadingRepository,
    ) { }

    async execute(data: Omit<Reading, 'id' | 'createdAt'>): Promise<Reading> {
        return this.readingRepository.save(data);
    }
}
