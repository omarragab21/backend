import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Reading {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    sensor: string;

    @Column('float')
    temperature: number;

    @Column('float')
    humidity: number;

    @CreateDateColumn()
    createdAt: Date;
}

