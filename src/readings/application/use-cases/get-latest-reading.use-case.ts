import { Injectable, Inject } from '@nestjs/common';
import { Reading } from '../../domain/entities/reading.model';
import type { IReadingRepository } from '../../domain/repositories/reading.repository.interface';

@Injectable()
export class GetLatestReadingUseCase {
    constructor(
        @Inject('IReadingRepository')
        private readonly readingRepository: IReadingRepository,
    ) { }

    async execute(): Promise<Reading | null> {
        return this.readingRepository.findLatest();
    }
}
