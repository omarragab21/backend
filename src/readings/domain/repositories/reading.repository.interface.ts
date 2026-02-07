import { Reading } from '../entities/reading.model';

export interface IReadingRepository {
    save(reading: Omit<Reading, 'id' | 'createdAt'>): Promise<Reading>;
    findLatest(): Promise<Reading | null>;
}
