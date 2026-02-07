"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReadingsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const readings_controller_1 = require("./infrastructure/controllers/readings.controller");
const reading_repository_1 = require("./infrastructure/persistence/repositories/reading.repository");
const readings_entity_1 = require("./infrastructure/persistence/entities/readings.entity");
const create_reading_use_case_1 = require("./application/use-cases/create-reading.use-case");
const get_latest_reading_use_case_1 = require("./application/use-cases/get-latest-reading.use-case");
let ReadingsModule = class ReadingsModule {
};
exports.ReadingsModule = ReadingsModule;
exports.ReadingsModule = ReadingsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([readings_entity_1.Reading])],
        controllers: [readings_controller_1.ReadingsController],
        providers: [
            create_reading_use_case_1.CreateReadingUseCase,
            get_latest_reading_use_case_1.GetLatestReadingUseCase,
            {
                provide: 'IReadingRepository',
                useClass: reading_repository_1.ReadingRepository,
            },
        ],
    })
], ReadingsModule);
//# sourceMappingURL=readings.module.js.map