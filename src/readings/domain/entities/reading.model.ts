export class Reading {
    constructor(
        public readonly id: number,
        public readonly sensor: string,
        public readonly temperature: number,
        public readonly humidity: number,
        public readonly createdAt: Date,
    ) { }
}
