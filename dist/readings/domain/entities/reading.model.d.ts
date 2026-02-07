export declare class Reading {
    readonly id: number;
    readonly sensor: string;
    readonly temperature: number;
    readonly humidity: number;
    readonly createdAt: Date;
    constructor(id: number, sensor: string, temperature: number, humidity: number, createdAt: Date);
}
