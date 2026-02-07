import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IReadingRepository } from '../../../domain/repositories/reading.repository.interface';
import { Reading as DomainReading } from '../../../domain/entities/reading.model';
import { Reading as TypeormReading } from '../entities/readings.entity';

@Injectable()
export class ReadingRepository implements IReadingRepository {
    constructor(
        @InjectRepository(TypeormReading)
        private readonly typeormRepository: Repository<TypeormReading>,
    ) { }

    async save(reading: Omit<DomainReading, 'id' | 'createdAt'>): Promise<DomainReading> {
        const typeormEntity = this.typeormRepository.create(reading);
        const savedEntity = await this.typeormRepository.save(typeormEntity);
        return this.toDomain(savedEntity);
    }

    async findLatest(): Promise<DomainReading | null> {
        const entity = await this.typeormRepository.findOne({
            order: { createdAt: 'DESC' },
        });
        return entity ? this.toDomain(entity) : null;
    }

    private toDomain(entity: TypeormReading): DomainReading {
        return new DomainReading(
            entity.id,
            entity.sensor,
            entity.temperature,
            entity.humidity,
            entity.createdAt,
        );
    }
}
