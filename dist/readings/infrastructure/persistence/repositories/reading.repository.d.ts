import { Repository } from 'typeorm';
import { IReadingRepository } from '../../../domain/repositories/reading.repository.interface';
import { Reading as DomainReading } from '../../../domain/entities/reading.model';
import { Reading as TypeormReading } from '../entities/readings.entity';
export declare class ReadingRepository implements IReadingRepository {
    private readonly typeormRepository;
    constructor(typeormRepository: Repository<TypeormReading>);
    save(reading: Omit<DomainReading, 'id' | 'createdAt'>): Promise<DomainReading>;
    findLatest(): Promise<DomainReading | null>;
    private toDomain;
}
