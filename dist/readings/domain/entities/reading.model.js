"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reading = void 0;
class Reading {
    id;
    sensor;
    temperature;
    humidity;
    createdAt;
    constructor(id, sensor, temperature, humidity, createdAt) {
        this.id = id;
        this.sensor = sensor;
        this.temperature = temperature;
        this.humidity = humidity;
        this.createdAt = createdAt;
    }
}
exports.Reading = Reading;
//# sourceMappingURL=reading.model.js.map